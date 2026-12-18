# Five fixes I shipped in Dreamshift

[Dreamshift](https://github.com/taskdeskdev/taskdesk), formerly Taskdesk, merged my three spreadsheet fixes and two Mac fixes.

My latest fix started with a file that looked complete. The preview showed 3,000 rows, but a final record containing just `""` was missing. I reported the bug in [#4957](https://github.com/taskdeskdev/taskdesk/issues/4957) and fixed it in [#4959](https://github.com/taskdeskdev/taskdesk/pull/4959). The [regression test](https://github.com/taskdeskdev/taskdesk/blob/4b6e2e0f0dac99de3c67776bc78f75b537f16fe1/server/docview.test.ts#L217-L220) also checks that a trailing newline adds no extra row. The PR received an [automated approval](https://github.com/taskdeskdev/taskdesk/pull/4959#pullrequestreview-6409358363) and [passed upstream CI](https://github.com/taskdeskdev/taskdesk/actions/runs/50281477069).

<a id="two-spreadsheet-bugs-you-can-reproduce"></a>

## Three spreadsheet bugs you can reproduce

I wrote a [small replay](checks/taskdesk.mjs) that passes the same files to the preview code immediately before and after each fix. Run it from a clone of [this profile](https://github.com/swonyu/swonyu) with Node.js 24 or newer.

```sh
node checks/taskdesk.mjs
```

The command downloads the preview modules from six pinned upstream revisions, checks their [SHA-256 digests](checks/taskdesk.json) and removes the temporary files when it finishes. It needs no packages or credentials. For an offline run, use Git 2.45 or newer and pass the path to a Taskdesk clone that contains all six commits and their file contents.

```sh
node checks/taskdesk.mjs ../taskdesk
```

| Case | What broke | What the check verifies |
| --- | --- | --- |
| [A note cut off in the sample, #2492](https://github.com/taskdeskdev/taskdesk/pull/2492) | A semicolon file had a note with hundreds of commas. The first 4 KiB ended inside the quotes. The header appeared in one cell. | The header occupies two cells. The full note, its line break and the next record survive. |
| [UTF-16 CSV and TSV, #3048](https://github.com/taskdeskdev/taskdesk/pull/3048) | The preview read UTF-16 as UTF-8, leaving zero bytes in the header. | Both byte orders preserve the city **الرياض** and the value **£1,200** in separate cells for each format. |
| [A missing final row, #4959](https://github.com/taskdeskdev/taskdesk/pull/4959) | A CSV or TSV ending in a quoted empty field on its own line lost that record if it had no trailing newline. | The parser keeps the empty record. If it is row 3,001, the preview shows 3,000 rows and warns about the limit. |

The replay checks the broken result on each parent and the corrected result after each merge. A plain UTF-8 file must open correctly on all six revisions. For the final-row fix it checks the parser’s row contents and the warning in the rendered HTML. At exactly 3,000 records the warning must stay hidden. A nonempty 3,001st record must trigger it on both revisions.

[Inspect the delimiter change](https://github.com/taskdeskdev/taskdesk/commit/29472f348cf1a92a5a40006fb2386770bd766e46) · [Inspect the decoder change](https://github.com/taskdeskdev/taskdesk/commit/a9b4d9681ee6689aeced2200fc98a10e6d0ea1bc) · [Check the latest run](https://github.com/swonyu/swonyu/actions/workflows/projects.yml)

## Two Mac fixes

**[A sign-in prompt that never appeared, #3137](https://github.com/taskdeskdev/taskdesk/pull/3137).** On a paired Mac the system tool `script` rejected the input socket. I changed how the command receives input and how an early exit returns its status. The regression test uses a stand-in command. [The review](https://github.com/taskdeskdev/taskdesk/pull/3137#pullrequestreview-6342254258) reported seven passing tests on a Mac, including the path through a pseudo-terminal.

**[A test that displayed a real notification, #3114](https://github.com/taskdeskdev/taskdesk/pull/3114).** A test for a fictional site could interrupt the person using the Mac. I replaced the notifier within that test. The change leaves the app’s notification code untouched.

The approvals on all three spreadsheet fixes and the notification test were marked as automated.

## A bug another contributor fixed

I reported a scheduling bug in [#2468](https://github.com/taskdeskdev/taskdesk/issues/2468). Just after the clocks jumped forward in Los Angeles, a daily 2:30 a.m. job was scheduled for the following day even though its shifted 3:30 a.m. run was still ahead. My [proposed fix, #2494](https://github.com/taskdeskdev/taskdesk/pull/2494), closed without merging. In the [issue discussion](https://github.com/taskdeskdev/taskdesk/issues/2468#issuecomment-7696692438), kpawlicki showed why a half-hour clock change could change which run came first. Kayalous wrote the [fix that merged, #3031](https://github.com/taskdeskdev/taskdesk/pull/3031).

The [scheduler replay](checks/taskdesk-cron.sh) runs my example against the parent and merge. It checks the day before the jump, the minute before it and the Lord Howe example from the discussion. It uses a local Taskdesk clone, Node.js 24+, Git 2.45+ and tar. Each revision runs with its own temporary data directory.

```sh
sh checks/taskdesk-cron.sh ../taskdesk
```
