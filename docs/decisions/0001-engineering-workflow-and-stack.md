# Decision: Engineering workflow and initial mobile stack

## Status

Accepted

## Context

PulseOS is starting as a solo personal app, but it should still be developed with strong engineering discipline. The repo needs a clear source of truth for work items, an isolation standard for implementation, and an initial mobile stack choice for the first iOS product slice.

## Decision

- GitHub Issues are the canonical source of truth for meaningful implementation work.
- Trello can hold ideas or parallel planning, but it does not authorize coding.
- Branch naming follows `codex/<type>-<issue-number>-<slug>`.
- Dedicated worktrees are reserved for major or parallel work under `.worktrees/<issue-number>-<slug>`.
- Expo React Native is the default stack for the first iOS product slice.

## Consequences

This keeps the repo lightweight but structured, reduces workflow ambiguity, and provides a fast path to the first iOS reminder app without taking on unnecessary native complexity at the start.
