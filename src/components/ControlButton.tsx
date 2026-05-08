import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

type Variant = 'primary' | 'secondary' | 'success';

interface Props {
  icon: string;
  onPress: () => void;
  variant?: Variant;
  size?: number;
  disabled?: boolean;
  style?: ViewStyle;
}

export default function ControlButton({
  icon,
  onPress,
  variant = 'secondary',
  size = 52,
  disabled = false,
  style,
}: Props) {
  const bgColor =
    variant === 'primary'
      ? '#5B4FCF'
      : variant === 'success'
      ? '#2ECC71'
      : '#F0EDF8';

  const iconColor =
    variant === 'primary' || variant === 'success' ? '#FFFFFF' : '#5B4FCF';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor,
          opacity: disabled ? 0.35 : 1,
          shadowColor: variant === 'primary' ? '#5B4FCF' : 'transparent',
        },
        style,
      ]}
    >
      <Text style={[styles.icon, { color: iconColor, fontSize: size * 0.35 }]}>
        {icon}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    fontWeight: '700',
    textAlign: 'center',
  },
});