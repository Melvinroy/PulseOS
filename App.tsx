import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { ReminderSettings, defaultReminderSettings } from './src/domain/reminders';
import {
  NotificationPermissionState,
  syncWaterReminderSchedule,
} from './src/services/notifications';
import {
  loadReminderSettings,
  saveReminderSettings,
} from './src/services/reminderSettingsStore';
import { HomeScreen } from './src/screens/HomeScreen';

export default function App() {
  const [settings, setSettings] = useState<ReminderSettings>(defaultReminderSettings);
  const [permissionState, setPermissionState] =
    useState<NotificationPermissionState>('undetermined');
  const [scheduledCount, setScheduledCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadSettings() {
      const storedSettings = await loadReminderSettings();

      if (!isMounted) {
        return;
      }

      setSettings(storedSettings);
      setIsReady(true);
    }

    void loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    let isMounted = true;

    async function persistAndSync() {
      await saveReminderSettings(settings);
      const result = await syncWaterReminderSchedule(settings);

      if (!isMounted) {
        return;
      }

      setPermissionState(result.permissionState);
      setScheduledCount(result.scheduledTimes.length);
    }

    void persistAndSync();

    return () => {
      isMounted = false;
    };
  }, [isReady, settings]);

  return (
    <>
      <StatusBar style="dark" />
      <HomeScreen
        settings={settings}
        isReady={isReady}
        onSettingsChange={setSettings}
        permissionState={permissionState}
        scheduledCount={scheduledCount}
      />
    </>
  );
}
