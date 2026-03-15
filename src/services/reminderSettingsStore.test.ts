import assert from 'node:assert/strict';
import test from 'node:test';

import { defaultReminderSettings } from '../domain/reminders';
import { normalizeReminderSettings } from './reminderSettingsStore';

test('fills missing stored settings with defaults', () => {
  const settings = normalizeReminderSettings({
    enabled: false,
  });

  assert.deepEqual(settings, {
    ...defaultReminderSettings,
    enabled: false,
  });
});

test('preserves valid stored wake and sleep hours', () => {
  const settings = normalizeReminderSettings({
    wakeTime: { hour: 6, minute: 0 },
    sleepTime: { hour: 23, minute: 0 },
    intervalHours: 4,
  });

  assert.equal(settings.wakeTime.hour, 6);
  assert.equal(settings.sleepTime.hour, 23);
  assert.equal(settings.intervalHours, 4);
});

test('falls back when stored time values are invalid', () => {
  const settings = normalizeReminderSettings({
    wakeTime: { hour: 29, minute: 0 },
    sleepTime: { hour: 10, minute: 99 },
    intervalHours: 0,
  });

  assert.deepEqual(settings, {
    ...defaultReminderSettings,
    sleepTime: { hour: 10, minute: 0 },
  });
});
