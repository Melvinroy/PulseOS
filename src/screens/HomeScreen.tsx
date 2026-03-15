import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import {
  formatReminderTime,
  generateReminderTimes,
  ReminderSettings,
  ReminderTime,
  withAdjustedHour,
} from '../domain/reminders';

type HomeScreenProps = {
  settings: ReminderSettings;
  isReady: boolean;
  onSettingsChange: (settings: ReminderSettings) => void;
  permissionState: 'granted' | 'denied' | 'undetermined';
  scheduledCount: number;
};

function adjustTime(time: ReminderTime, deltaHours: number): ReminderTime {
  return withAdjustedHour(time, deltaHours);
}

export function HomeScreen({
  settings,
  isReady,
  onSettingsChange,
  permissionState,
  scheduledCount,
}: HomeScreenProps) {
  const reminderPreview = generateReminderTimes(settings)
    .map(formatReminderTime)
    .join(', ');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.phoneShell}>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>PulseOS</Text>
            <Text style={styles.title}>Hydration, without friction.</Text>
            <Text style={styles.body}>
              A focused daily reminder app for one job: keep your water cadence
              active between wake-up and sleep.
            </Text>
          </View>

          <View style={styles.primaryCard}>
            <View style={styles.row}>
              <View>
                <Text style={styles.cardLabel}>Water reminders</Text>
                <Text style={styles.cardValue}>
                  {settings.enabled ? 'Enabled' : 'Paused'}
                </Text>
              </View>
              <Switch
                value={settings.enabled}
                onValueChange={value =>
                  onSettingsChange({
                    ...settings,
                    enabled: value,
                  })
                }
                trackColor={{ false: '#cbd2d9', true: '#7cc4a5' }}
                thumbColor={settings.enabled ? '#1f7a5a' : '#ffffff'}
              />
            </View>

            <Text style={styles.cardMeta}>
              Every {settings.intervalHours} hours
            </Text>
            <Text style={styles.cardMeta}>
              {settings.enabled && reminderPreview
                ? `Next daily times: ${reminderPreview}`
                : 'Reminders are off until you enable them.'}
            </Text>
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Daily window</Text>
            <Text style={styles.sectionBody}>
              Set the hours where reminders are allowed to appear.
            </Text>

            <TimeAdjuster
              label="Wake time"
              value={settings.wakeTime}
              onChange={value =>
                onSettingsChange({
                  ...settings,
                  wakeTime: value,
                })
              }
            />

            <TimeAdjuster
              label="Sleep time"
              value={settings.sleepTime}
              onChange={value =>
                onSettingsChange({
                  ...settings,
                  sleepTime: value,
                })
              }
            />
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Status</Text>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Permission</Text>
              <Text style={styles.metricValue}>{permissionState}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Scheduled reminders</Text>
              <Text style={styles.metricValue}>{scheduledCount}</Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Saved locally</Text>
              <Text style={styles.metricValue}>{isReady ? 'yes' : 'loading'}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type TimeAdjusterProps = {
  label: string;
  value: ReminderTime;
  onChange: (value: ReminderTime) => void;
};

function TimeAdjuster({ label, value, onChange }: TimeAdjusterProps) {
  return (
    <View style={styles.timeBlock}>
      <Text style={styles.timeLabel}>{label}</Text>
      <View style={styles.timeRow}>
        <Pressable
          onPress={() => onChange(adjustTime(value, -1))}
          style={styles.timeButton}
        >
          <Text style={styles.timeButtonText}>-1h</Text>
        </Pressable>
        <Text style={styles.timeValue}>{formatReminderTime(value)}</Text>
        <Pressable
          onPress={() => onChange(adjustTime(value, 1))}
          style={styles.timeButton}
        >
          <Text style={styles.timeButtonText}>+1h</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#efe7da',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  phoneShell: {
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    borderRadius: 36,
    padding: 18,
    backgroundColor: '#f9f6f0',
    shadowColor: '#45331c',
    shadowOpacity: 0.12,
    shadowRadius: 30,
    shadowOffset: {
      width: 0,
      height: 14,
    },
    elevation: 5,
  },
  hero: {
    marginBottom: 18,
    padding: 18,
    borderRadius: 28,
    backgroundColor: '#f2e8d5',
  },
  eyebrow: {
    marginBottom: 10,
    color: '#8c6b2e',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: {
    marginBottom: 12,
    color: '#1f2933',
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 38,
  },
  body: {
    color: '#5c6570',
    fontSize: 16,
    lineHeight: 24,
  },
  primaryCard: {
    marginBottom: 16,
    padding: 20,
    borderRadius: 28,
    backgroundColor: '#1d6b55',
  },
  sectionCard: {
    marginBottom: 16,
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLabel: {
    marginBottom: 8,
    color: '#dceee6',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  cardValue: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
  },
  cardMeta: {
    marginTop: 8,
    color: '#d6ece2',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    marginBottom: 6,
    color: '#102a43',
    fontSize: 20,
    fontWeight: '700',
  },
  sectionBody: {
    marginBottom: 18,
    color: '#6b7280',
    fontSize: 15,
    lineHeight: 22,
  },
  timeBlock: {
    marginBottom: 18,
  },
  timeLabel: {
    marginBottom: 10,
    color: '#486581',
    fontSize: 14,
    fontWeight: '700',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeButton: {
    minWidth: 76,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#eef2f5',
    alignItems: 'center',
  },
  timeButtonText: {
    color: '#102a43',
    fontSize: 15,
    fontWeight: '700',
  },
  timeValue: {
    minWidth: 92,
    textAlign: 'center',
    color: '#102a43',
    fontSize: 28,
    fontWeight: '700',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f5',
  },
  metricLabel: {
    color: '#52606d',
    fontSize: 15,
  },
  metricValue: {
    color: '#102a43',
    fontSize: 15,
    fontWeight: '700',
  },
  card: {
    shadowColor: '#1f2933',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 2,
  },
});
