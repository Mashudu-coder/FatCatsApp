import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import FilterChips from '../../components/FilterChips';
import TabScreenHeader from '../../components/TabScreenHeader';
import { useResults } from '../../context/ResultsContext';
import { colors, spacing } from '../../theme';
import ClubResultsTab from './results/ClubResultsTab';
import MyResultsTab from './results/MyResultsTab';
import PBsTab from './results/PBsTab';
import StatisticsTab from './results/StatisticsTab';

const resultsTabs = ['My Results', 'PBs', 'Statistics', 'Club Results'] as const;
type ResultsTab = (typeof resultsTabs)[number];

export default function ResultsScreen() {
  const router = useRouter();
  const { results } = useResults();
  const [tab, setTab] = useState<ResultsTab>('My Results');

  const verifiedCount = results.filter((r) => r.status === 'verified').length;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <TabScreenHeader
        title="Results"
        subtitle={`${verifiedCount} verified races`}
      />

      <FilterChips small options={resultsTabs} selected={tab} onSelect={setTab} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {tab === 'My Results' && <MyResultsTab />}
        {tab === 'PBs' && <PBsTab />}
        {tab === 'Statistics' && <StatisticsTab />}
        {tab === 'Club Results' && <ClubResultsTab />}
      </ScrollView>

      {/* Fixed button under the list */}
      <View style={styles.footer}>
        <Button
          title="Submit Race Result"
          icon={<Feather name="plus" size={18} color={colors.white} />}
          onPress={() => router.navigate('/member-submit-result')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: spacing.base,
  },

  footer: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
});