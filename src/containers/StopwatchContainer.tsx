import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import CircularProgress from '../components/CircularProgress';
import ControlButton from '../components/ControlButton';

interface Lap {
  id: number;
  label: string;
  time: number;
  split: number;
}

const formatTime = (ms: number): string => {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const formatMs = (ms: number): string => {
  return String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
};

export default function StopwatchContainer() {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<Lap[]>([]);
  const [lapStart, setLapStart] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);

  const statusLabel = isRunning ? 'Running' : elapsed > 0 ? 'Paused' : 'Ready';

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now();
      intervalRef.current = setInterval(() => {
        setElapsed(accumulatedRef.current + (Date.now() - startTimeRef.current));
      }, 16);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      accumulatedRef.current = elapsed;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleStartPause = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const handleLap = useCallback(() => {
    if (!isRunning) return;
    const lapTime = elapsed - lapStart;
    const newLap: Lap = {
      id: laps.length + 1,
      label: `Lap ${laps.length + 1}`,
      time: elapsed,
      split: lapTime,
    };
    setLaps((prev) => [newLap, ...prev]);
    setLapStart(elapsed);
  }, [elapsed, isRunning, lapStart, laps.length]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setElapsed(0);
    accumulatedRef.current = 0;
    setLaps([]);
    setLapStart(0);
  }, []);

  const minLapTime = laps.length > 0 ? Math.min(...laps.map((l) => l.split)) : 0;
  const maxLapTime = laps.length > 0 ? Math.max(...laps.map((l) => l.split)) : 0;

  // Progress: one lap = 60 seconds cycle
  const lapProgress = laps.length > 0
    ? ((elapsed - lapStart) % 60000) / 60000
    : (elapsed % 60000) / 60000;

  return (
    <View style={styles.container}>
      {/* Status */}
      <Text style={styles.statusLabel}>{statusLabel}</Text>

      {/* Circular Progress */}
      <View style={styles.progressWrapper}>
        <CircularProgress progress={lapProgress} size={200} strokeWidth={10}>
          <Text style={styles.timeText}>{formatTime(elapsed)}</Text>
          <Text style={styles.msText}>.{formatMs(elapsed)}</Text>
        </CircularProgress>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <ControlButton
          icon={isRunning ? '⏮' : '↺'}
          onPress={isRunning ? handleLap : handleReset}
          variant="secondary"
          size={52}
          disabled={elapsed === 0}
        />
        <ControlButton
          icon={isRunning ? '⏸' : '▶'}
          onPress={handleStartPause}
          variant="primary"
          size={64}
        />
        <ControlButton
          icon="⚑"
          onPress={handleLap}
          variant="secondary"
          size={52}
          disabled={!isRunning}
        />
      </View>

      {/* Laps */}
      {laps.length > 0 && (
        <ScrollView
          style={styles.lapScroll}
          showsVerticalScrollIndicator={false}
        >
          {laps.map((lap) => {
            const isBest = lap.split === minLapTime && laps.length > 1;
            const isWorst = lap.split === maxLapTime && laps.length > 1;
            return (
              <View key={lap.id} style={styles.lapRow}>
                <Text style={styles.lapLabel}>{lap.label}</Text>
                <Text
                  style={[
                    styles.lapTime,
                    isBest && styles.lapBest,
                    isWorst && styles.lapWorst,
                  ]}
                >
                  {formatTime(lap.split)}.{formatMs(lap.split)}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      )}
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
  msText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#8B82C4',
    textAlign: 'center',
    marginTop: 2,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  lapScroll: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: '#EEEAF8',
    paddingTop: 8,
  },
  lapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F0EDF8',
  },
  lapLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B6290',
  },
  lapTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1340',
    fontVariant: ['tabular-nums'],
  },
  lapBest: {
    color: '#2ECC71',
  },
  lapWorst: {
    color: '#E74C3C',
  },
});