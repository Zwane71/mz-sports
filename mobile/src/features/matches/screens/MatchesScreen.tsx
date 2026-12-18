
import { Text, View } from "react-native";
import { styles } from "../styles/matches.style";

export default function MatchesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MATCHES</Text>
      <Text style={styles.subtitle}>
        Fixtures, live scores and match results.
      </Text>
    </View>
  );
}

