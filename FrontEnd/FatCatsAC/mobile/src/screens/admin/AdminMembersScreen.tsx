import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SearchInput from '../../components/SearchInput';
import StatusBadge from '../../components/StatusBadge';
import { members } from '../../data/admin';
import { colors, radius, shadows, spacing, typography } from '../../theme';

export default function AdminMembersScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const filtered = members.filter((m) =>
    `${m.firstName} ${m.surname} ${m.membershipNumber} ${m.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
        style={[styles.header, { paddingTop: Math.max(spacing.xxxl, insets.top + spacing.sm) }]}
      >
        <Text accessibilityRole="header" style={styles.title}>Members</Text>
        <Text style={styles.subtitle}>{members.length} registered members</Text>
      </LinearGradient>

      <View style={styles.searchWrap}>
        <SearchInput value={search} onChangeText={setSearch} placeholder="Search members…" />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((m) => (
          <View key={m.id} style={styles.row}>
            <LinearGradient colors={[colors.memberAvatarStart, colors.memberAvatarEnd]} style={styles.avatar}>
              <Text style={styles.avatarText}>{m.firstName[0]}{m.surname[0]}</Text>
            </LinearGradient>
            <View style={styles.rowText}>
              <Text style={styles.name}>{m.firstName} {m.surname}</Text>
              <Text style={styles.email} numberOfLines={1}>{m.email}</Text>
              <Text style={styles.meta}>{m.membershipNumber} · {m.region}</Text>
            </View>
            <StatusBadge label="Active" tone="success" />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
  title: { ...typography.tabTitle, color: colors.white },
  subtitle: { ...typography.secondary, color: colors.whiteMuted, marginTop: 2 },
  searchWrap: { paddingHorizontal: spacing.base, paddingVertical: spacing.md },
  list: { paddingHorizontal: spacing.base, paddingBottom: spacing.base, gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  avatar: { width: 44, height: 44, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...typography.stepTitle, color: colors.primary },
  rowText: { flex: 1, minWidth: 0 },
  name: { ...typography.stepTitle, color: colors.text },
  email: { ...typography.small, color: colors.textMuted },
  meta: { ...typography.small, color: colors.textMuted },
});