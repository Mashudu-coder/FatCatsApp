import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';

export type NavigationTab = {
  route: string; // the route name, e.g. 'member-home'
  label: string;
  renderIcon: (color: string, active: boolean) => ReactNode;
  badgeCount?: number; // shown as a small red circle on the icon
};

type BottomNavigationBarProps = {
  tabs: NavigationTab[];
  activeRoute: string;
  onTabPress: (route: string) => void;
};

export default function BottomNavigationBar({
  tabs,
  activeRoute,
  onTabPress,
}: BottomNavigationBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        { paddingBottom: Math.max(insets.bottom, spacing.xl) },
      ]}
    >
      {tabs.map((tab) => {
        const active = tab.route === activeRoute;
        const color = active ? colors.primary : colors.textMuted;
        const badge = tab.badgeCount ?? 0;

        return (
          <Pressable
            key={tab.route}
            onPress={() => onTabPress(tab.route)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={
              badge > 0 ? `${tab.label}, ${badge} unread` : tab.label
            }
            style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
          >
            <View>
              {tab.renderIcon(color, active)}

              {badge > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {badge > 9 ? '9+' : badge}
                  </Text>
                </View>
              )}
            </View>

            <Text style={[styles.label, { color }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
    backgroundColor: colors.navBackground,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  tab: {
    minWidth: 64,
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },

  tabPressed: {
    backgroundColor: colors.background,
  },

  label: {
    ...typography.smallMedium,
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    ...typography.badgeText,
    fontSize: 9,
    lineHeight: 12,
    color: colors.white,
  },
});