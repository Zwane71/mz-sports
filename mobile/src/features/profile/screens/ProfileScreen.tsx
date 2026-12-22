
import { Alert, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { useAuth } from '@/hooks/useAuth';
import { COLORS } from '@/constants';
import { PrimaryButton } from '@/components/common';
import { styles } from '../styles/profile.style';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();

  const fullName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(' ');

  const handleLogout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out of Mz Sports?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              router.replace('/login');
            } catch {
              Alert.alert('Error', 'Unable to log out. Please try again.');
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={styles.title}>MY PROFILE</Text>
        <Text style={styles.subtitle}>
          Manage your account and personal details.
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(user?.first_name?.[0] || user?.username?.[0] || 'F').toUpperCase()}
          </Text>
        </View>

        <Text style={styles.name}>
          {fullName || user?.username || 'Mz Sports Fan'}
        </Text>

        <Text style={styles.role}>
          {user?.role || 'FAN'}
        </Text>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>ACCOUNT INFORMATION</Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Username</Text>
          <Text style={styles.value}>{user?.username || '-'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Email address</Text>
          <Text style={styles.value}>{user?.email || '-'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>First name</Text>
          <Text style={styles.value}>{user?.first_name || '-'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Last name</Text>
          <Text style={styles.value}>{user?.last_name || '-'}</Text>
        </View>
      </View>

      <PrimaryButton
        title={isLoading ? 'LOGGING OUT...' : 'LOG OUT'}
        onPress={handleLogout}
        disabled={isLoading}
      />

      <Text style={styles.footer}>
        MZ SPORTS · WATCH EVERY GAME
      </Text>
    </ScrollView>
  );
}
