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
import { useLocalSearchParams, useRouter } from 'expo-router';

import { resetPassword } from '@/services/auth.service';
import { COLORS } from '@/constants';
import { styles } from '../styles/auth.styles';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { uid, token } = useLocalSearchParams<{
    uid: string;
    token: string;
  }>();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('Missing information', 'Please complete both password fields.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Weak password', 'Your password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password mismatch', 'Your passwords do not match.');
      return;
    }

    if (!uid || !token) {
      Alert.alert('Invalid link', 'This password-reset link is incomplete.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await resetPassword(uid, token, password);

      Alert.alert('Success', response.detail, [
        {
          text: 'Go to login',
          onPress: () => router.replace('/login'),
        },
      ]);
    } catch (error) {
      Alert.alert(
        'Reset failed',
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
            <Text style={styles.heading}>Create new password</Text>

            <Text style={styles.description}>
              Choose a new password for your Mz Sports account.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>New password</Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter new password"
                  placeholderTextColor={COLORS.muted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />

                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <Text style={styles.passwordToggle}>
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm new password</Text>

              <TextInput
                style={styles.input}
                placeholder="Confirm new password"
                placeholderTextColor={COLORS.muted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
            </View>

            <Pressable
              style={[
                styles.loginButton,
                isLoading && styles.disabledButton,
              ]}
              onPress={handleReset}
              disabled={isLoading}
            >
              <Text style={styles.loginButtonText}>
                {isLoading ? 'RESETTING...' : 'RESET PASSWORD'}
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
