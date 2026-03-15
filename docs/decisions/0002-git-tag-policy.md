# Decision: Git tag policy

## Status

Accepted

## Context

The PulseOS workflow already uses issues, labels, branches, worktrees, and handoff notes. A tag policy is needed so validated milestones and releases can be referenced cleanly without overloading labels or branch names.

## Decision

- GitHub labels remain the classification mechanism for issues.
- Git tags are reserved for validated checkpoints that are already on `main`.
- Annotated tags are required.
- Milestone tags use `milestone/<slug>`.
- Release tags use semantic versions in the form `v<major>.<minor>.<patch>`.

## Consequences

This keeps planning artifacts separate from release markers and makes it easy to identify stable checkpoints later without turning tags into another task tracker.
