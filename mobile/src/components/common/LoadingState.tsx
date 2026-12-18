
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { loading } from './styles/styling';
import { COLORS } from '@/constants/colors';


type LoadingStateProps = {
  message?: string;
};

export default function LoadingState({
  message = 'Loading...',
}: LoadingStateProps) {
  return (
    <View style={loading.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />

      <Text style={loading.message}>{message}</Text>
    </View>
  );
}

