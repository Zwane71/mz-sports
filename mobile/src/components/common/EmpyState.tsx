
import { View, Text, StyleSheet } from 'react-native';
import { states } from "./styles/styling"

type EmptyStateProps = {
  title: string;
  message: string;
  icon?: string;
};

export default function EmptyState({
  title,
  message,
  icon = '📭',
}: EmptyStateProps) {
  return (
    <View style={states.container}>
      <Text style={states.icon}>{icon}</Text>

      <Text style={states.title}>{title}</Text>

      <Text style={states.message}>{message}</Text>
    </View>
  );
}

