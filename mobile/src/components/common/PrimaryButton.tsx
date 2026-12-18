
import { Pressable, Text, StyleSheet } from 'react-native';
import { primaryButtons } from "./styles/styling"

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      style={[primaryButtons.button, disabled && primaryButtons.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={primaryButtons.text}>{title}</Text>
    </Pressable>
  );
}

