import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Button from '../../components/Button';
import Input from '../../components/Input';
import ScreenHeader from '../../components/ScreenHeader';
import { useAdministrators } from '../../context/AdministratorsContext';
import { colors, radius, spacing, typography } from '../../theme';

export default function InviteAdminScreen() {
  const router = useRouter();
  const { inviteAdmin } = useAdministrators();
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');

  const isValid = firstName.trim().length > 0 && surname.trim().length > 0 && email.includes('@');

  const send = () => {
    if (!isValid) return;
    inviteAdmin(`${firstName.trim()} ${surname.trim()}`, email.trim());
    router.navigate({ pathname: '/admin-invite-sent', params: { name: `${firstName} ${surname}`, email } });
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Invite Administrator" subtitle="Invite a trusted member as Admin" onBack={() => router.replace('/admin-management')} />
        <View style={styles.body}>
          <View style={styles.notice}>
            <Feather name="lock" size={16} color={colors.primary} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.noticeTitle}>Role fixed to Admin</Text>
              <Text style={styles.noticeText}>Invitations can only grant Admin access. Super Admin access cannot be granted through this form.</Text>
            </View>
          </View>

          <View style={styles.twoColumns}>
            <View style={styles.column}>
              <Input label="First Name" placeholder="First name" value={firstName} onChangeText={setFirstName} autoCapitalize="words" />
            </View>
            <View style={styles.column}>
              <Input label="Surname" placeholder="Surname" value={surname} onChangeText={setSurname} autoCapitalize="words" />
            </View>
          </View>

          <Input label="Email Address" placeholder="invitee@example.co.za" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

          <View style={styles.roleBox}>
            <Text style={styles.roleLabel}>ROLE</Text>
            <View style={styles.roleRow}>
              <Text style={styles.roleValue}>Admin</Text>
              <Text style={styles.roleFixed}>Fixed</Text>
            </View>
          </View>

          <View style={styles.hint}>
            <Text style={styles.hintText}>Enter any details and tap Send Invitation to continue the demo.</Text>
          </View>

          <Button title="Send Invitation" onPress={send} disabled={!isValid} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  body: { padding: spacing.lg, gap: spacing.base },
  notice: { flexDirection: 'row', gap: spacing.md, padding: spacing.base, borderRadius: radius.lg, backgroundColor: colors.noticeBackground, borderWidth: 1, borderColor: colors.noticeBorder },
  noticeTitle: { ...typography.noticeTitle, color: colors.primary, marginBottom: 2 },
  noticeText: { ...typography.small, color: colors.primaryDark },
  twoColumns: { flexDirection: 'row', gap: spacing.md },
  column: { flex: 1 },
  roleBox: { gap: spacing.sm },
  roleLabel: { ...typography.fieldLabel, color: colors.textMuted },
  roleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.base, borderRadius: radius.md, backgroundColor: colors.lockedBackground, borderWidth: 1, borderColor: colors.border },
  roleValue: { ...typography.secondarySemiBold, color: colors.adminIcon },
  roleFixed: { ...typography.small, color: colors.textMuted },
  hint: { padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.infoBlueBackground },
  hintText: { ...typography.small, color: colors.infoBlue },
});