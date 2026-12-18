
import { View, Text,  } from 'react-native';
import { styles } from '../styles/new.style';

export default function NewsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SPORTS NEWS</Text>
      <Text style={styles.subtitle}>
        Latest sports news, updates and stories from across Lesotho.
      </Text>
    </View>
  );
}

