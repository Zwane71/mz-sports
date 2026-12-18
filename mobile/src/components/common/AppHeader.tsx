
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { styles } from './styles/styling';

type AppHeaderProps = {
  showProfile?: boolean;
  onProfilePress?: () => void;
};

export default function AppHeader({
  showProfile = true,
  onProfilePress,
}: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.logo}>
          MZ <Text style={styles.logoAccent}>SPORTS</Text>
        </Text>

        <Text style={styles.tagline}>SHEBELLA PAPALI EOHLE</Text>
      </View>

      {showProfile && (
        <Pressable
          style={styles.profileButton}
          onPress={onProfilePress}
        >
          <Text style={styles.profileIcon}>👤</Text>
        </Pressable>
      )}
    </View>
  );
}

