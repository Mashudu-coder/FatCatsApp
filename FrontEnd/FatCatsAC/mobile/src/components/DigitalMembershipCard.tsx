import { Platform, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, typography } from '../theme';
import Glow from './Glow';
import RunnerIcon from './RunnerIcon';

type DigitalMembershipCardProps = {
  name: string;
  membershipNumber: string;
  region: string;
  memberSince: string; // e.g. "Mar 2021"
  status: string; // e.g. "Active"
  dotColor?: string; // defaults to the "active" green
};

function Detail({
  label,
  value,
  valueColor = colors.white,
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <View>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={[styles.detailValue, { color: valueColor }]}>{value}</Text>
    </View>
  );
}

// The crimson member card in the Profile screen
export default function DigitalMembershipCard({
  name,
  membershipNumber,
  region,
  memberSince,
  status,
  dotColor,
}: DigitalMembershipCardProps) {
  return (
    <View
      accessible
      accessibilityLabel={
        `Member card. ${name}, membership number ${membershipNumber}. ` +
        `Region ${region}. Member since ${memberSince}. Status ${status}.`
      }
      style={styles.shadow}
    >
      <LinearGradient
        colors={[colors.primary, colors.primaryDarkest]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Glow
          id="cardGlowTop"
          size={160}
          color={colors.white}
          opacity={0.1}
          style={{ top: -48, right: -48 }}
        />
        <Glow
          id="cardGlowBottom"
          size={128}
          color="#000000"
          opacity={0.15}
          style={{ bottom: -38, left: -38 }}
        />

        <View style={styles.content}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.eyebrow}>Member Card</Text>
              <Text style={styles.club}>Fat Cats Athletic Club</Text>
            </View>

            <View style={styles.logo}>
              <RunnerIcon size={32} />
            </View>
          </View>

          <Text style={styles.name}>{name.toUpperCase()}</Text>
          <Text style={styles.number}>{membershipNumber}</Text>

          <View style={styles.details}>
            <Detail label="Region" value={region} />
            <Detail label="Member Since" value={memberSince} />
            <Detail label="Status" value={status} valueColor={dotColor ?? colors.statusOpen} />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  // The shadow sits on an outer view, because the card clips its glows
  shadow: {
    borderRadius: radius.lg,
    shadowColor: colors.cardShadowMedium,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },

  card: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },

  content: {
    padding: spacing.lg,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },

  eyebrow: {
    ...typography.cardEyebrow,
    color: colors.whiteFaint,
    marginBottom: 2,
  },

  club: {
    ...typography.label,
    color: colors.whiteStrong,
  },

  logo: {
    opacity: 0.6,
  },

  name: {
    ...typography.memberCardName,
    color: colors.white,
  },

  number: {
    ...typography.small,
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
    letterSpacing: 1.2,
    color: colors.whiteMuted,
    marginTop: spacing.xs,
  },

  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.base,
  },

  detailLabel: {
    ...typography.small,
    color: colors.whiteHint,
  },

  detailValue: {
    ...typography.secondarySemiBold,
  },
});