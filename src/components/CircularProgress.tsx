import React from 'react';
import { View } from 'react-native';

interface Props {
  progress: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  children?: React.ReactNode;
}

export default function CircularProgress({
  progress,
  size = 200,
  strokeWidth = 10,
  color = '#5B4FCF',
  trackColor = '#E8E4F8',
  children,
}: Props) {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const halfSize = size / 2;
  const innerSize = size - strokeWidth * 2;

  // Total degrees to fill (0 → 360)
  const degrees = clampedProgress * 360;

  // Right half: visible only when degrees > 0, rotates from -180 to 0
  // At degrees=0 → rotate(-180) = hidden behind mask
  // At degrees=180 → rotate(0) = fully shown
  const showRightHalf = degrees > 0;
  const rightRotate = degrees >= 180 ? 0 : degrees - 180; // -180 to 0

  // Left half: only shown after 50%
  const showLeftHalf = degrees > 180;
  const leftRotate = degrees - 180; // 0 to 180

  return (
    <View style={{ width: size, height: size }}>
      {/* Grey track ring */}
      <View
        style={{
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: halfSize,
          borderWidth: strokeWidth,
          borderColor: trackColor,
        }}
      />

      {/* Right half clip container */}
      {showRightHalf && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: halfSize,
            width: halfSize,
            height: size,
            overflow: 'hidden',
          }}
        >
          {/* Full circle clipped to right half, rotated to reveal arc */}
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: -halfSize,
              width: size,
              height: size,
              borderRadius: halfSize,
              borderWidth: strokeWidth,
              borderColor: color,
              transformOrigin: `${halfSize}px ${halfSize}px`,
              transform: [{ rotate: `${rightRotate}deg` }],
            }}
          />
        </View>
      )}

      {/* Left half clip container — only after 50% progress */}
      {showLeftHalf && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: halfSize,
            height: size,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: size,
              height: size,
              borderRadius: halfSize,
              borderWidth: strokeWidth,
              borderColor: color,
              transformOrigin: `${halfSize}px ${halfSize}px`,
              transform: [{ rotate: `${leftRotate}deg` }],
            }}
          />
        </View>
      )}

      {/* White inner circle (donut hole) */}
      <View
        style={{
          position: 'absolute',
          top: strokeWidth,
          left: strokeWidth,
          width: innerSize,
          height: innerSize,
          borderRadius: innerSize / 2,
          backgroundColor: '#FFFFFF',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </View>
    </View>
  );
}