import { Animated, Pressable, StyleSheet } from 'react-native';
import { useEffect, useRef } from 'react';
import { colors } from '../theme';

export default function ToggleSwitch({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: value ? 1 : 0, duration: 150, useNativeDriver: false }).start();
  }, [value]);

  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      style={[styles.track, { backgroundColor: value ? colors.primary : colors.checkboxBorder }]}
    >
      <Animated.View
        style={[
          styles.thumb,
          { left: anim.interpolate({ inputRange: [0, 1], outputRange: [2, 26] }) },
        ]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { width: 52, height: 28, borderRadius: 14, justifyContent: 'center' },
  thumb: { position: 'absolute', width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFFFFF' },
});