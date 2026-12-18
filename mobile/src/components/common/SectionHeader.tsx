
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { sectionHeader } from './styles/styling';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export default function SectionHeader({
  title,
  actionLabel,
  onActionPress,
}: SectionHeaderProps) {
  return (
    <View style={sectionHeader.container}>
      <Text style={sectionHeader.title}>{title}</Text>

      {actionLabel && (
        <Pressable onPress={onActionPress}>
          <Text style={sectionHeader.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

