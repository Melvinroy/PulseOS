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
7. open a PR

## Isolation Standard

Use branch names:

- `codex/feature-<issue-number>-<slug>`
- `codex/bugfix-<issue-number>-<slug>`
- `codex/refactor-<issue-number>-<slug>`

Use `.worktrees/<issue-number>-<slug>` for major or parallel tracks.

## Validation Standard

At minimum:

- local build or static checks relevant to the touched code
- tests for logic-heavy changes where practical
- manual iOS verification for visible behavior changes
- explicit note for anything skipped
