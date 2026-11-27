import { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import RunnerIcon from '../../components/RunnerIcon';
import { colors, radius, spacing, typography } from '../../theme';

const SHOW_TIME = 2400; // how long the splash stays (ms), same as Figma
const FADE_OUT_TIME = 250; // the last part is a quick fade to Welcome

type SplashScreenProps = {
  onFinish: () => void;
};

type GlowProps = {
  id: string;
  size: number;
  color: string;
  opacity: number;
  style?: StyleProp<ViewStyle>;
};

// A soft round glow in the background (decorative)
function Glow({ id, size, color, opacity, style }: GlowProps) {
  return (
    <View
      pointerEvents="none"
      style={[{ position: 'absolute', width: size, height: size }, style]}
    >
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={opacity} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2}
          fill={`url(#${id})`}
        />
      </Svg>
    </View>
  );
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const logoFade = useRef(new Animated.Value(0)).current; // logo group fades in
  const screenOpacity = useRef(new Animated.Value(1)).current; // whole screen fades out
  const dots = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    // Logo and text fade in and rise 6px
    Animated.timing(logoFade, {
      toValue: 1,
      duration: 800,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    // The three dots pulse one after the other, forever
    const pulses = dots.map((value, index) =>
      Animated.sequence([
        Animated.delay(index * 200),
        Animated.loop(
          Animated.sequence([
            Animated.timing(value, {
              toValue: 1,
              duration: 600,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
            Animated.timing(value, {
              toValue: 0,
              duration: 600,
              easing: Easing.inOut(Easing.ease),
              useNativeDriver: true,
            }),
          ])
        ),
      ])
    );
    pulses.forEach((pulse) => pulse.start());

    // Fade the whole screen out at the end, then tell the layout we are done
    const timer = setTimeout(() => {
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: FADE_OUT_TIME,
        useNativeDriver: true,
      }).start(() => onFinish());
    }, SHOW_TIME - FADE_OUT_TIME);

    return () => {
      clearTimeout(timer);
      pulses.forEach((pulse) => pulse.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View
      accessible
      accessibilityLabel="Fat Cats Athletic Club, loading"
      style={[styles.root, { opacity: screenOpacity }]}
    >
      <StatusBar style="light" />

      <LinearGradient
        colors={[colors.primary, colors.primaryDark, colors.splashDark]}
        locations={[0, 0.55, 1]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={styles.gradient}
      >
        {/* Ambient glows */}
        <Glow
          id="splashGlowTop"
          size={256}
          color={colors.white}
          opacity={0.12}
          style={{ top: '25%', left: '50%', marginLeft: -128, marginTop: -128 }}
        />
        <Glow
          id="splashGlowBottom"
          size={192}
          color={colors.glowRed}
          opacity={0.15}
          style={{ bottom: '25%', right: 0 }}
        />

        {/* Logo and name */}
        <Animated.View
          style={[
            styles.logoGroup,
            {
              opacity: logoFade,
              transform: [
                {
                  translateY: logoFade.interpolate({
                    inputRange: [0, 1],
                    outputRange: [6, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.logoBox}>
            <RunnerIcon size={52} speedLines />
          </View>

          <Text style={styles.label}>Fat Cats</Text>
          <Text style={styles.title}>ATHLETIC CLUB</Text>
          <Text style={styles.country}>SOUTH AFRICA</Text>
        </Animated.View>

        {/* Loading dots */}
        <View style={styles.dots}>
          {dots.map((value, index) => (
            <Animated.View
              key={index}
              style={[
                styles.dot,
                {
                  opacity: value.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.4, 1],
                  }),
                  transform: [
                    {
                      scale: value.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.3],
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  // Sits on top of the whole app until it fades out
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  logoGroup: {
    alignItems: 'center',
  },

  logoBox: {
    width: 96,
    height: 96,
    borderRadius: radius.lg,
    backgroundColor: colors.statTileFill,
    borderWidth: 1,
    borderColor: colors.splashGlassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },

  label: {
    ...typography.splashLabel,
    color: colors.white,
    opacity: 0.8,
    marginBottom: spacing.xs,
  },

  title: {
    ...typography.splashTitle,
    color: colors.white,
  },

  country: {
    ...typography.splashTagline,
    color: colors.whiteFaint,
    marginTop: spacing.md,
  },

  dots: {
    position: 'absolute',
    bottom: 48,
    flexDirection: 'row',
    gap: 6,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.white,
  },
});