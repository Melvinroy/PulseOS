# PulseOS Workflow

This repo follows a principal-style workflow calibrated for a solo product.

## Source Of Truth

- Chat is for request intake and decision-making.
- GitHub Issues are the implementation source of truth.
- The repo is the durable memory layer.

## Standard Flow

1. clarify the task
2. create or link the GitHub issue
3. choose branch or worktree isolation
4. implement one bounded change
5. validate locally
6. write repo memory
7. merge cleanly to `main`
8. create an annotated milestone or release tag when appropriate
9. open or finalize a PR

## Isolation Standard

Use branch names:

- `codex/feature-<issue-number>-<slug>`
- `codex/bugfix-<issue-number>-<slug>`
- `codex/refactor-<issue-number>-<slug>`

Use `.worktrees/<issue-number>-<slug>` for major or parallel tracks.

## Classification And Tagging

Use GitHub labels for work classification. Current examples include:

- `feature`
- `bug`
- `process`
- `ios`
- `mobile`

Use annotated Git tags for validated checkpoints only after the relevant code is on `main`.

- `milestone/<slug>` for meaningful internal delivery checkpoints
- `v<major>.<minor>.<patch>` for release baselines

Tags are not used for planning, scoping, or in-progress work.

## Validation Standard

At minimum:

- local build or static checks relevant to the touched code
- tests for logic-heavy changes where practical
- manual iOS verification for visible behavior changes
- explicit note for anything skipped

## Tag Creation Rule

Create a tag only when all of the following are true:

- the scoped change is merged to `main`
- validation is recorded
- the checkpoint is worth naming for future reference

Use annotated tags, not lightweight tags.
