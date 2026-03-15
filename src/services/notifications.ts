import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import {
  ReminderSettings,
  ReminderTime,
  formatReminderTime,
  generateReminderTimes,
} from '../domain/reminders';

const REMINDER_KIND = 'water-reminder';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export type NotificationPermissionState =
  | 'granted'
  | 'denied'
  | 'undetermined';

export async function getNotificationPermissionState(): Promise<NotificationPermissionState> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return 'undetermined';
  }

  const permissions = await Notifications.getPermissionsAsync();
  return permissions.status;
}

export async function requestNotificationPermissions(): Promise<NotificationPermissionState> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return 'undetermined';
  }

  const permissions = await Notifications.requestPermissionsAsync();
  return permissions.status;
}

function buildNotificationTrigger(time: ReminderTime): Notifications.DailyTriggerInput {
  return {
    type: Notifications.SchedulableTriggerInputTypes.DAILY,
    hour: time.hour,
    minute: time.minute,
  };
}

function buildNotificationContent(
  time: ReminderTime,
): Notifications.NotificationContentInput {
  return {
    title: 'Drink water',
    body: `Hydration check-in for ${formatReminderTime(time)}.`,
    sound: true,
    data: {
      kind: REMINDER_KIND,
      reminderTime: formatReminderTime(time),
    },
  };
}

export async function cancelWaterReminderNotifications(): Promise<void> {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return;
  }

  const scheduledNotifications =
    await Notifications.getAllScheduledNotificationsAsync();

  const matchingNotifications = scheduledNotifications.filter(
    notification => notification.content.data?.kind === REMINDER_KIND,
  );

  await Promise.all(
    matchingNotifications.map(notification =>
      Notifications.cancelScheduledNotificationAsync(notification.identifier),
    ),
  );
}

export async function syncWaterReminderSchedule(
  settings: ReminderSettings,
): Promise<{
  permissionState: NotificationPermissionState;
  scheduledTimes: ReminderTime[];
}> {
  const currentPermissionState = await getNotificationPermissionState();
  const permissionState =
    currentPermissionState === 'granted'
      ? currentPermissionState
      : await requestNotificationPermissions();

  await cancelWaterReminderNotifications();

  if (!settings.enabled || permissionState !== 'granted') {
    return {
      permissionState,
      scheduledTimes: [],
    };
  }

  const scheduledTimes = generateReminderTimes(settings);

  await Promise.all(
    scheduledTimes.map(time =>
      Notifications.scheduleNotificationAsync({
        content: buildNotificationContent(time),
        trigger: buildNotificationTrigger(time),
      }),
    ),
  );

  return {
    permissionState,
    scheduledTimes,
  };
}
