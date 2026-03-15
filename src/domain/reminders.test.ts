import assert from 'node:assert/strict';
import test from 'node:test';

import {
  defaultReminderSettings,
  formatReminderTime,
  generateReminderTimes,
} from './reminders';

test('generates in-window reminders for a same-day wake and sleep window', () => {
  const reminders = generateReminderTimes(defaultReminderSettings).map(
    formatReminderTime,
  );

  assert.deepEqual(reminders, ['08:00', '12:00', '16:00', '20:00']);
});

test('returns no reminders when disabled', () => {
  const reminders = generateReminderTimes({
    ...defaultReminderSettings,
    enabled: false,
  });

  assert.deepEqual(reminders, []);
});

test('supports a wake-to-sleep window that wraps past midnight', () => {
  const reminders = generateReminderTimes({
    enabled: true,
    wakeTime: { hour: 20, minute: 0 },
    sleepTime: { hour: 8, minute: 0 },
    intervalHours: 4,
  }).map(formatReminderTime);

  assert.deepEqual(reminders, ['20:00', '00:00', '04:00']);
});

test('does not schedule a reminder at the exact sleep cutoff', () => {
  const reminders = generateReminderTimes({
    enabled: true,
    wakeTime: { hour: 8, minute: 0 },
    sleepTime: { hour: 16, minute: 0 },
    intervalHours: 4,
  }).map(formatReminderTime);

  assert.deepEqual(reminders, ['08:00', '12:00']);
});
