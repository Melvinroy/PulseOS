# Handoff: Water reminder scheduling service

## Summary

Added the reminder domain model, pure schedule-generation logic, Expo notification permission and scheduling helpers, and a basic home-screen preview of permission state and scheduled reminder count.

## Validation

- completed validation:
  - `npm install`
  - `npx tsc --noEmit`
  - `npm test`
  - `npx expo config --json`
- skipped validation:
  - manual iOS simulator or device verification of notification permissions and scheduled reminders was not performed in this Windows environment

## Risks / Follow-ups

- known risk: notification permission behavior and repeating daily triggers still need manual iOS verification
- follow-up issue or `#4`, `#5`
