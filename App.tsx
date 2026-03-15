import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { defaultReminderSettings } from './src/domain/reminders';
import {
  NotificationPermissionState,
  syncWaterReminderSchedule,
} from './src/services/notifications';
import { HomeScreen } from './src/screens/HomeScreen';

export default function App() {
  const [permissionState, setPermissionState] =
    useState<NotificationPermissionState>('undetermined');
  const [scheduledCount, setScheduledCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function syncSchedule() {
      const result = await syncWaterReminderSchedule(defaultReminderSettings);

      if (!isMounted) {
        return;
      }

      setPermissionState(result.permissionState);
      setScheduledCount(result.scheduledTimes.length);
    }

    void syncSchedule();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <HomeScreen
        permissionState={permissionState}
        scheduledCount={scheduledCount}
      />
    </>
  );
}
