
import { View, Text, } from 'react-native';
import { styles } from '../styles/watch.style';


export default function WatchScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>WATCH</Text>
      <Text style={styles.subtitle}>
        Highlights, match replays and unforgettable sporting moments.
      </Text>
    </View>
  );
}

