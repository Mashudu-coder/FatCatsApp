import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../theme';

type RunnerIconProps = {
  size?: number;
  color?: string;
  speedLines?: boolean; // the three faded lines behind the runner (Splash)
};

export default function RunnerIcon({
  size = 44,
  color = colors.white,
  speedLines = false,
}: RunnerIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      // Decorative icon, so screen readers skip it
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {/* Head */}
      <Circle cx={30} cy={10} r={5} fill={color} opacity={0.95} />

      {/* Left leg */}
      <Path
        d="M26 16 L20 32 L14 44"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Right arm */}
      <Path
        d="M26 16 L32 26 L40 30"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Right leg */}
      <Path
        d="M20 32 L28 36 L36 44"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {speedLines && (
        <>
          <Path
            d="M8 22 L18 22"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.4}
          />
          <Path
            d="M6 27 L16 27"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.3}
          />
          <Path
            d="M10 32 L18 32"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.2}
          />
        </>
      )}
    </Svg>
  );
}