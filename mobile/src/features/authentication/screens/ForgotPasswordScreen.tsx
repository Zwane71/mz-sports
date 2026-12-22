import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { requestPasswordReset } from '@/services/auth.service';
import { COLORS } from '@/constants';
import { styles } from '../styles/auth.styles';

export default function ForgotPasswordScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRequest = async () => {
    if (!email.trim()) {
      Alert.alert('Missing email', 'Please enter your email address.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await requestPasswordReset(email.trim());

      Alert.alert('Check your email', response.detail, [
        {
          text: 'OK',
          onPress: () => router.replace('/login'),
        },
      ]);
    } catch (error) {
      Alert.alert(
        'Request failed',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>MZ SPORTS</Text>
            <Text style={styles.tagline}>SHEBELLA PAPALI EOHLE</Text>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.heading}>Forgot password?</Text>

            <Text style={styles.description}>
              Enter the email address linked to your account.
              We'll send you instructions to reset your password.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email address</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor={COLORS.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Pressable
              style={[
                styles.loginButton,
                isLoading && styles.disabledButton,
              ]}
              onPress={handleRequest}
              disabled={isLoading}
            >
              <Text style={styles.loginButtonText}>
                {isLoading ? 'SENDING...' : 'SEND RESET LINK'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.forgotPassword}
              onPress={() => router.replace('/login')}
            >
              <Text style={styles.forgotPasswordText}>Back to login</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
