import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import {
  defaultReminderSettings,
  formatReminderTime,
  generateReminderTimes,
} from '../domain/reminders';

type HomeScreenProps = {
  permissionState: 'granted' | 'denied' | 'undetermined';
  scheduledCount: number;
};

const cadenceHours = defaultReminderSettings.intervalHours;
const reminderPreview = generateReminderTimes(defaultReminderSettings)
  .map(formatReminderTime)
  .join(', ');

export function HomeScreen({
  permissionState,
  scheduledCount,
}: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.eyebrow}>PulseOS</Text>
        <Text style={styles.title}>Water reminders, kept simple.</Text>
        <Text style={styles.body}>
          This iOS-first baseline is ready for the next issues: wake and sleep
          settings, notification permissions, and four-hour reminder scheduling.
        </Text>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Initial cadence</Text>
          <Text style={styles.cardValue}>Every {cadenceHours} hours</Text>
          <Text style={styles.cardMeta}>Preview: {reminderPreview}</Text>
          <Text style={styles.cardMeta}>Permission: {permissionState}</Text>
          <Text style={styles.cardMeta}>
            Scheduled reminders: {scheduledCount}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f1e8',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'center',
    backgroundColor: '#f5f1e8',
  },
  eyebrow: {
    marginBottom: 12,
    color: '#7b6f57',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    marginBottom: 16,
    color: '#1f2933',
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 42,
  },
  body: {
    maxWidth: 320,
    marginBottom: 28,
    color: '#52606d',
    fontSize: 17,
    lineHeight: 26,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    shadowColor: '#1f2933',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 2,
  },
  cardLabel: {
    marginBottom: 8,
    color: '#7b6f57',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardValue: {
    marginBottom: 12,
    color: '#102a43',
    fontSize: 24,
    fontWeight: '700',
  },
  cardMeta: {
    marginTop: 4,
    color: '#486581',
    fontSize: 14,
    lineHeight: 20,
  },
});
