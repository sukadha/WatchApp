import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import StopwatchContainer from '../../containers/StopwatchContainer';
import TimerContainer from '../../containers/TimerContainer';

type ActiveMode = 'stopwatch' | 'timer';

export default function HomeScreen() {
  const [activeMode, setActiveMode] = useState<ActiveMode>('stopwatch');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F2FC" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>Sukadha</Text>
        <Text style={styles.appTagline}>Focus & Flow</Text>
      </View>

      {/* Mode Toggle */}
      <View style={styles.modeToggleWrapper}>
        <View style={styles.modeToggle}>
          <TouchableOpacity
            style={[
              styles.modeButton,
              activeMode === 'stopwatch' && styles.modeButtonActive,
            ]}
            onPress={() => setActiveMode('stopwatch')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.modeButtonText,
                activeMode === 'stopwatch' && styles.modeButtonTextActive,
              ]}
            >
              Stopwatch
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.modeButton,
              activeMode === 'timer' && styles.modeButtonActive,
            ]}
            onPress={() => setActiveMode('timer')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.modeButtonText,
                activeMode === 'timer' && styles.modeButtonTextActive,
              ]}
            >
              Timer
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeMode === 'stopwatch' ? (
          <StopwatchContainer />
        ) : (
          <TimerContainer />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F2FC',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1340',
    letterSpacing: -0.5,
  },
  appTagline: {
    fontSize: 13,
    fontWeight: '500',
    color: '#8B82C4',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  modeToggleWrapper: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: '#E8E4F8',
    borderRadius: 12,
    padding: 4,
    alignSelf: 'center',
  },
  modeButton: {
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  modeButtonActive: {
    backgroundColor: '#5B4FCF',
    shadowColor: '#5B4FCF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B82C4',
    letterSpacing: 0.2,
  },
  modeButtonTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
});