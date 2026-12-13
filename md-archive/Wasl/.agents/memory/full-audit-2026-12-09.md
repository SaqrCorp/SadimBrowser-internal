---
name: Memory is newer than a list read before a change; tests clean up in one place
description: The 2026-12-09 full audit: list hooks that check for writes made while they read, one settings save at a time, guest import by kept ids, async opens that check the view is still there, the web suite's shared cleanup.
---
Rule: a hook that reads a stored list and also writes to it must not let a read that a local write overtook replace
memory. `useChats` uses `writtenSince` and `mergeList`, `useProjects` a `revision` count; a new list hook needs the
same. Settings saves go through one chain (`saving` in `useSettingsSync`), each reading `version.current` when it
runs. Guest import deletes only the ids the account now holds (`importChats` and `importProjects` fill `kept`).
Anything opened asynchronously (microphone, recorder) checks the view is still there when it arrives and closes
itself otherwise. Web tests rely on `apps/web/test/setup.ts` for `cleanup()`, an empty body and real timers;
module state a test changes is reset by the test (`forgetLegalShown`).

Why (2026-12-09, full audit on top of #184): a project or chat made while the first list loaded vanished from the
sidebar; two settings changes a second apart lost the second to a conflict reread; a guest's chat the server
refused was deleted at sign-in; closing the voice view while the microphone opened left it recording; 7 of 9
shuffled web test orders failed because roots, timers and legal state outlived their tests.

How to apply: before adding a list, store or async device open, write the race as a test first (a list that
answers after a change; a component unmounted before its open resolves). Run the web suite with
`--sequence.shuffle.tests` and two seeds before pushing.
