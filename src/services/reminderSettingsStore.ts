import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ReminderSettings,
  ReminderTime,
  defaultReminderSettings,
} from '../domain/reminders';

const STORAGE_KEY = 'pulseos.reminder-settings';

type StoredReminderSettings = Partial<ReminderSettings> & {
  wakeTime?: Partial<ReminderTime>;
  sleepTime?: Partial<ReminderTime>;
};

function normalizeTime(
  value: Partial<ReminderTime> | undefined,
  fallback: ReminderTime,
): ReminderTime {
  const hour =
    typeof value?.hour === 'number' && value.hour >= 0 && value.hour <= 23
      ? value.hour
      : fallback.hour;
  const minute =
    typeof value?.minute === 'number' && value.minute >= 0 && value.minute <= 59
      ? value.minute
      : fallback.minute;

  return { hour, minute };
}

export function normalizeReminderSettings(
  value: StoredReminderSettings | null | undefined,
): ReminderSettings {
  return {
    enabled:
      typeof value?.enabled === 'boolean'
        ? value.enabled
        : defaultReminderSettings.enabled,
    wakeTime: normalizeTime(value?.wakeTime, defaultReminderSettings.wakeTime),
    sleepTime: normalizeTime(value?.sleepTime, defaultReminderSettings.sleepTime),
    intervalHours:
      typeof value?.intervalHours === 'number' && value.intervalHours > 0
        ? value.intervalHours
        : defaultReminderSettings.intervalHours,
  };
}

export async function loadReminderSettings(): Promise<ReminderSettings> {
  const rawValue = await AsyncStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return defaultReminderSettings;
  }

  try {
    return normalizeReminderSettings(
      JSON.parse(rawValue) as StoredReminderSettings,
    );
  } catch {
    return defaultReminderSettings;
  }
}

export async function saveReminderSettings(
  settings: ReminderSettings,
): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
