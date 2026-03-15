export type ReminderTime = {
  hour: number;
  minute: number;
};

export type ReminderSettings = {
  enabled: boolean;
  wakeTime: ReminderTime;
  sleepTime: ReminderTime;
  intervalHours: number;
};

const MINUTES_PER_DAY = 24 * 60;

export function formatReminderTime(time: ReminderTime): string {
  return `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(
    2,
    '0',
  )}`;
}

export function timeToMinutes(time: ReminderTime): number {
  return time.hour * 60 + time.minute;
}

export function withAdjustedHour(
  time: ReminderTime,
  deltaHours: number,
): ReminderTime {
  const nextHour = (time.hour + deltaHours + 24) % 24;

  return {
    hour: nextHour,
    minute: time.minute,
  };
}

export function generateReminderTimes(settings: ReminderSettings): ReminderTime[] {
  if (!settings.enabled || settings.intervalHours <= 0) {
    return [];
  }

  const wakeMinutes = timeToMinutes(settings.wakeTime);
  const sleepMinutes = timeToMinutes(settings.sleepTime);
  const intervalMinutes = settings.intervalHours * 60;

  const windowLength =
    sleepMinutes > wakeMinutes
      ? sleepMinutes - wakeMinutes
      : MINUTES_PER_DAY - wakeMinutes + sleepMinutes;

  if (windowLength <= 0) {
    return [];
  }

  const reminders: ReminderTime[] = [];

  for (
    let offsetMinutes = 0;
    offsetMinutes < windowLength;
    offsetMinutes += intervalMinutes
  ) {
    const totalMinutes = (wakeMinutes + offsetMinutes) % MINUTES_PER_DAY;
    reminders.push({
      hour: Math.floor(totalMinutes / 60),
      minute: totalMinutes % 60,
    });
  }

  return reminders;
}

export const defaultReminderSettings: ReminderSettings = {
  enabled: true,
  wakeTime: { hour: 8, minute: 0 },
  sleepTime: { hour: 22, minute: 0 },
  intervalHours: 4,
};
