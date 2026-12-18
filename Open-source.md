# Four changes I shipped in Dreamshift

Dreamshift was called Taskdesk when I made these changes. The [repository](https://github.com/taskdeskdev/taskdesk) still uses that name. Each change below has merged.

## Two spreadsheet bugs you can reproduce

An export can open without an error and still put values in the wrong columns. I wrote a [small replay](checks/taskdesk.mjs) that passes the same bytes to the preview code immediately before and after each fix. Run it from a clone of [this profile](https://github.com/swonyu/swonyu) with Node.js 24 or newer.

```sh
node checks/taskdesk.mjs
```

The command downloads ten TypeScript files from four specific upstream revisions. It checks the [SHA-256 digests](checks/taskdesk.json) before loading each pair and cleans up the temporary files when it finishes. It needs no packages or credentials. For an offline run, use Git 2.45 or newer and pass the path to a complete local Taskdesk clone. The clone needs all four commits and their file contents.

```sh
node checks/taskdesk.mjs ../taskdesk
```

| Case | What broke | What the check verifies |
| --- | --- | --- |
| [A note cut off in the sample, #2492](https://github.com/taskdeskdev/taskdesk/pull/2492) | A semicolon file had a note with hundreds of commas. The first 4 KiB ended inside the quotes. The header appeared in one cell. | The header occupies two cells. The full note, its line break and the next record survive. |
| [UTF-16 CSV and TSV, #3048](https://github.com/taskdeskdev/taskdesk/pull/3048) | The preview read UTF-16 as UTF-8, leaving zero bytes in the header. | Both byte orders preserve the city **الرياض** and the value **£1,200** in separate cells for each format. |

Expect five failing examples on the parent revisions and five passing examples after the fixes. A plain UTF-8 file must work on all four revisions. The check reads the HTML produced by the real preview function. File downloads and other formats are outside its scope.

[Inspect the delimiter change](https://github.com/taskdeskdev/taskdesk/commit/29472f348cf1a92a5a40006fb2386770bd766e46) · [Inspect the decoder change](https://github.com/taskdeskdev/taskdesk/commit/a9b4d9681ee6689aeced2200fc98a10e6d0ea1bc) · [Check the latest run](https://github.com/swonyu/swonyu/actions/workflows/projects.yml)

## Two Mac fixes

**[A sign-in prompt that never appeared, #3137](https://github.com/taskdeskdev/taskdesk/pull/3137).** On a paired Mac the system tool `script` rejected the input socket. I changed how the command receives input and how an early exit returns its status. The regression test uses a stand-in command. [The review](https://github.com/taskdeskdev/taskdesk/pull/3137#pullrequestreview-6342254258) reported seven passing tests on a Mac, including the path through a pseudo-terminal.

**[A test that displayed a real notification, #3114](https://github.com/taskdeskdev/taskdesk/pull/3114).** A test for a fictional site could interrupt the person using the Mac. I replaced the notifier within that test. The change leaves the app’s notification code untouched.

The approvals on the two spreadsheet fixes and the notification test were marked as automated. The Mac sign-in review records the environment and test result.
