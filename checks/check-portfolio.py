"""Run python3 checks/check-portfolio.py from the profile root with Poppler installed."""

import re
from collections import defaultdict
from pathlib import Path
from subprocess import check_output

PDF = "docs/Saleh-Alayed-Portfolio.pdf"
PROFILE = "https://github.com/swonyu/swonyu/blob/main/"
PULL = "https://github.com/taskdeskdev/taskdesk/pull/"
# Open-source.md lists these five merged fixes above the scheduler example.
FIXES = {"2492", "3048", "3114", "3137", "4959"}
LINK = re.compile(r"\[([^\]\n]+)\]\(([^\s)]+)\)")
REPO = re.compile(r"https://github\.com/swonyu/([\w.-]+)(?:[/?#]|$)", re.I)
DEMO = re.compile(r"https://swonyu\.github\.io/sla-review/?(?:[#?].*)?$")
CONTACT = re.compile(
    r"mailto:|tel:|https?://wa\.me/|[\w.+-]+@[\w.-]+\.\w+"
    r"|(?<!\d)(?:\+?966[ ()-]*|0)5(?:[ ()-]*\d){8}(?!\d)", re.I
)


def repository(url):
    match = REPO.match(url)
    return match[1].casefold().removesuffix(".git") if match else None


def compact(name):
    return re.sub(r"[\W_]+", "", name.casefold())


def check(index, readme, pdf):
    # The first link for each project supplies its public name. Later links cite evidence.
    projects = {}
    for label, url in LINK.findall(index):
        repo = repository(url)
        if repo and repo != "swonyu":
            projects.setdefault(repo, label)
    if "sla-review" not in projects:
        raise SystemExit("PROJECTS.md must include SLA Review.")

    text = check_output(["pdftotext", "-enc", "UTF-8", "-", "-"], input=pdf).decode()
    links = check_output(["pdfinfo", "-url", "-"], input=pdf).decode()
    metadata = check_output(["pdfinfo", "-"], input=pdf).decode()
    if CONTACT.search("\n".join([text, links, metadata])):
        raise SystemExit("Check the public PDF for private contact details.")

    pages = text.split("\f")
    by_page = defaultdict(list)
    for page, url in re.findall(r"^ *(\d+)\s+Annotation\s+(\S+)", links, re.M):
        by_page[int(page)].append(url)

    covered = set()
    demo = fixes = False
    for page, urls in by_page.items():
        page_text = pages[page - 1]
        # Navigation alone cannot substitute for a project example.
        if re.search(r"^(?:portfolio */ *|table of )?contents *$", page_text, re.I | re.M):
            continue
        body = compact(page_text)
        homes = {url.casefold().removesuffix("/") for url in urls}
        for repo, name in projects.items():
            if f"https://github.com/swonyu/{repo}" in homes and compact(name) in body:
                covered.add(repo)
        if "slareview" in body and any(DEMO.match(url) for url in urls):
            demo = True
        if "dreamshift" in body and re.search(r"\bmerged\b", page_text, re.I):
            # Compare the order too, so two swapped buttons cannot pass.
            labels = re.findall(r"\b(?:pull\s+request|PR)\s*#?\s*(\d+)\b", page_text, re.I)
            targets = [url.removeprefix(PULL) for url in urls if url.startswith(PULL)]
            if labels == targets and len(labels) == len(FIXES) and set(labels) == FIXES:
                fixes = True

    missing = sorted(projects.keys() - covered)
    if missing:
        raise SystemExit("No matching name and repository home on a PDF page for " + ", ".join(missing))

    if not fixes:
        raise SystemExit("Show and link all five merged pull requests on the Dreamshift page.")

    profile = {url.removeprefix(PROFILE): label for label, url in LINK.findall(readme)}
    if not demo or not any(DEMO.match(url) for url in profile):
        raise SystemExit("Link the live SLA Review demo in README.md and on its PDF page.")
    if "PROJECTS.md" not in profile or PDF not in profile:
        raise SystemExit("Link both PROJECTS.md and the portfolio PDF in README.md.")
    count = re.compile(rf"\b{len(projects)}[\s-]+projects?\b", re.I)
    if not count.search(profile[PDF]) or not count.search(text):
        raise SystemExit(f"Show the current count of {len(projects)} projects in the PDF and its README link.")
    print(f"Verified {len(projects)} project names and repository homes, five merged fixes and the SLA demo.")


if __name__ == "__main__":
    check(Path("PROJECTS.md").read_text(), Path("README.md").read_text(), Path(PDF).read_bytes())
