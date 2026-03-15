# PulseOS Tags

PulseOS uses labels, branches, worktrees, and tags for different purposes.

## Purpose Split

- Issues define scope and acceptance criteria.
- Labels classify issues.
- Branches and worktrees isolate implementation.
- Tags name validated checkpoints after merge.

## Tag Types

- `milestone/<slug>`
  - Use for important internal checkpoints such as `milestone/workflow-bootstrap` or `milestone/v1-reminders-ready`.
- `v<major>.<minor>.<patch>`
  - Use for release baselines such as `v0.1.0`.

## Rules

- Create annotated tags only.
- Create tags from `main`, not from feature branches.
- Tag only after validation is recorded.
- Do not create tags for every commit or every merged issue.

## Typical Flow

1. Finish the scoped issue.
2. Merge the issue branch to `main`.
3. Confirm validation and handoff are complete.
4. Create the annotated tag if the checkpoint is worth naming.
