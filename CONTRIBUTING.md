# Contributing To PulseOS

## Default Development Mode

Use planning first for any non-trivial request. The expected sequence is:

1. clarify the request
2. create or link a GitHub issue
3. isolate the work in a branch or worktree
4. implement in bounded scope
5. validate
6. leave repo memory
7. merge cleanly and tag validated milestones or releases when appropriate
8. open or finalize a PR

## Canonical Tracker

GitHub Issues are the canonical source of truth for implementation work. Trello can hold ideas or parallel planning, but it does not replace the GitHub issue.

## Required Issue Content

Every feature or bug issue must include:

- summary
- user value
- scope
- acceptance criteria
- out of scope
- validation
- dependencies or follow-ups

## Branching And Worktrees

Use:

- `codex/feature-<issue-number>-<slug>`
- `codex/bugfix-<issue-number>-<slug>`
- `codex/refactor-<issue-number>-<slug>`

Use a dedicated worktree under `.worktrees/<issue-number>-<slug>` for major work or for parallel tracks that should not share a working directory.

## Labels And Tags

Use GitHub labels to classify issues such as `feature`, `bug`, `process`, `ios`, and `mobile`.

Use annotated Git tags to mark validated checkpoints after code is on `main`:

- `milestone/<slug>` for important internal checkpoints
- `v<major>.<minor>.<patch>` for release baselines

Do not use tags as a substitute for issues, labels, or branches.

## Validation Standard

Every PR and handoff must state:

- what was validated
- what was not validated
- any visible behavior that still needs manual iOS confirmation

Visible app changes require manual iOS verification. Logic-heavy changes should include tests where practical.

## Repo Memory

Meaningful work should leave:

- a handoff note in `docs/handoffs/`
- a decision note in `docs/decisions/` when behavior or architecture changes in a durable way

## Pull Request Standard

Each PR must:

- link the GitHub issue
- summarize what changed
- call out risks
- record validation
- identify explicit follow-up work if the branch does not complete the larger initiative
- note whether a milestone or release tag should be created after merge
