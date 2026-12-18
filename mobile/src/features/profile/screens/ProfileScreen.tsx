
import { View, Text } from 'react-native';
import { styles } from '../styles/profile.style';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MY PROFILE</Text>
      <Text style={styles.subtitle}>
        Manage your account, preferences and personal details.
      </Text>
    </View>
  );
}

