import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

type GlowProps = {
  id: string; // must be different for every glow on a screen
  size: number;
  color: string;
  opacity: number;
  fadeAt?: number; // where the glow has faded out (0 to 1)
  style?: StyleProp<ViewStyle>;
};

// A soft round glow in the background (decorative)
export default function Glow({
  id,
  size,
  color,
  opacity,
  fadeAt = 1,
  style,
}: GlowProps) {
  return (
    <View
      pointerEvents="none"
      style={[{ position: 'absolute', width: size, height: size }, style]}
    >
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={opacity} />
            <Stop offset={fadeAt} stopColor={color} stopOpacity={0} />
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