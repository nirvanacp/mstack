---
name: mstack-commit
description: Write or review the subject and detailed development record for one applet repository commit, including documentation changes.
---

# Write an applet commit

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md). Apply this procedure in applet repositories only. The commit body is the development changelog. Leave historical entries in place. Do not create a separate change file or append a running history to the spec, task list or verification notes.

## Establish what belongs together

Check the Git root, branch, HEAD, status and the full diff against the intended base. Read enough surrounding code or previous text to explain the old behavior. Separate unrelated work. Reconcile affected [tasks](../../references/foundations/project-structure.md#keep-tasks-current) and run the applicable checks. For a draft or review, describe missing evidence and leave Git untouched.

## Write for the next maintainer

Use the repository's subject convention. For Moksha use `<type>/(<area>): <imperative phrase>`. Choose feat, fix, docs, chore or build. Name the smallest recognizable area. Start the phrase with a lowercase verb, omit the final period and aim for a subject under 60 characters. Read recent subjects for vocabulary.

Leave a blank line. Write the long description in your own words. Explain what someone experienced before, why that mattered and what prompted the change. Describe what changed and how it works now at the level needed to understand the decision. Include a constraint, rejected alternative or remaining limitation when it explains the result. For documentation or refactors, describe the old workflow or organization and what stays unchanged.

Use short paragraphs, wrapping near 72 columns where practical. Give concrete verification results and distinguish gaps from observed outcomes. Omit file inventories, chat transcripts and guesses. Include an issue reference only when known and relevant. Separate required trailers from the prose with a blank line.

## Example

```text
fix/(reader): restore the selected story on return

Back used to restore a row number. If the feed refreshed while a story
was open, that position could point to a different story.

The reader now saves the story key and its offset in the active feed.
On return it finds that key in the refreshed rows. If the story has
disappeared, it starts at the top instead of selecting a neighbor.

I checked both cases with a reordered fixture. I did not check process
restart on a device.
```

## Check the result

For an authorized commit, stage only the intended paths. Compare the message with the entire staged diff, run `git diff --cached --check` and verify the root, branch and HEAD again. Read the resulting message with `git log -1 --format=%B`. Someone reading it without the thread should understand the change and its limits. Follow the [owner's publication rules](../../references/foundations/repository.md) separately.
