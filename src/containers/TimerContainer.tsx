import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import CircularProgress from '../components/CircularProgress';
import ControlButton from '../components/ControlButton';

const PRESETS = [
  { label: '1 min', value: 60000 },
  { label: '5 min', value: 300000 },
  { label: '10 min', value: 600000 },
  { label: '25 min', value: 1500000 },
];

const formatTime = (ms: number): string => {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export default function TimerContainer() {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[2].value); // 10 min default
  const [remaining, setRemaining] = useState(PRESETS[2].value);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(PRESETS[2].value);

  const statusLabel = isFinished
    ? 'Done!'
    : isRunning
    ? 'Counting down'
    : remaining < selectedPreset
    ? 'Paused'
    : 'Set Timer';

  useEffect(() => {
    if (isRunning) {
      endTimeRef.current = Date.now() + remaining;
      intervalRef.current = setInterval(() => {
        const left = endTimeRef.current - Date.now();
        if (left <= 0) {
          setRemaining(0);
          setIsRunning(false);
          setIsFinished(true);
          if (intervalRef.current) clearInterval(intervalRef.current);
        } else {
          setRemaining(left);
        }
      }, 50);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handlePreset = useCallback((value: number) => {
    if (isRunning) return;
    setSelectedPreset(value);
    setRemaining(value);
    setIsFinished(false);
  }, [isRunning]);

  const handleStartPause = useCallback(() => {
    if (isFinished) return;
    setIsRunning((prev) => !prev);
  }, [isFinished]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setRemaining(selectedPreset);
    setIsFinished(false);
  }, [selectedPreset]);

  const handleCancel = useCallback(() => {
    setIsRunning(false);
    setRemaining(selectedPreset);
    setIsFinished(false);
  }, [selectedPreset]);

  const progress = selectedPreset > 0 ? remaining / selectedPreset : 0;

  return (
    <View style={styles.container}>
      {/* Status */}
      <Text style={styles.statusLabel}>{statusLabel}</Text>

      {/* Circular Progress */}
      <View style={styles.progressWrapper}>
        <CircularProgress
          progress={progress}
          size={200}
          strokeWidth={10}
          color={isFinished ? '#2ECC71' : '#5B4FCF'}
        >
          <Text style={[styles.timeText, isFinished && styles.timeFinished]}>
            {formatTime(remaining)}
          </Text>
          <Text style={styles.remainingLabel}>
            {isFinished ? 'complete!' : 'remaining'}
          </Text>
        </CircularProgress>
      </View>

      {/* Presets */}
      <View style={styles.presets}>
        {PRESETS.map((p) => (
          <TouchableOpacity
            key={p.value}
            style={[
              styles.presetButton,
              selectedPreset === p.value && styles.presetButtonActive,
              isRunning && styles.presetDisabled,
            ]}
            onPress={() => handlePreset(p.value)}
            disabled={isRunning}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.presetText,
                selectedPreset === p.value && styles.presetTextActive,
              ]}
            >
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <ControlButton
          icon="↺"
          onPress={handleReset}
          variant="secondary"
          size={52}
          disabled={remaining === selectedPreset && !isRunning}
        />
        <ControlButton
          icon={isRunning ? '⏸' : isFinished ? '✓' : '▶'}
          onPress={handleStartPause}
          variant={isFinished ? 'success' : 'primary'}
          size={64}
          disabled={isFinished || remaining === 0}
        />
        <ControlButton
          icon="✕"
          onPress={handleCancel}
          variant="secondary"
          size={52}
          disabled={!isRunning && remaining === selectedPreset}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#5B4FCF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  statusLabel: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1340',
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  progressWrapper: {
    alignItems: 'center',
    marginVertical: 16,
  },
  timeText: {
    fontSize: 40,
    fontWeight: '700',
    color: '#1A1340',
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  timeFinished: {
    color: '#2ECC71',
  },
  remainingLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#8B82C4',
    marginTop: 4,
    textAlign: 'center',
  },
  presets: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  presetButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#F4F2FC',
    minWidth: 56,
    alignItems: 'center',
  },
  presetButtonActive: {
    backgroundColor: '#E8E4F8',
    borderWidth: 2,
    borderColor: '#5B4FCF',
  },
  presetDisabled: {
    opacity: 0.5,
  },
  presetText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B6290',
  },
  presetTextActive: {
    color: '#5B4FCF',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});