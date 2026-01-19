/**
 * LoginScreen
 * Login form with username and password
 * Uses react-hook-form + Yup for validation
 * All text uses i18n translation keys
 * All colors from theme
 */

import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { useLoginViewModel } from '../hooks/useLoginViewModel';
import { LoginRequest } from '../types/auth.types';

// Validation schema
const loginSchema = yup.object().shape({
  username: yup.string().required('validation.required'),
  password: yup
    .string()
    .required('validation.required')
    .min(6, 'validation.minLength'),
});

export const LoginScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { login, isLoading, error } = useLoginViewModel();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginRequest) => {
    await login(data);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.fontSize.xxl,
              },
            ]}
          >
            {t('auth.welcomeBack')}
          </Text>
          <Text
            style={[
              styles.subtitle,
              {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.fontSize.md,
              },
            ]}
          >
            {t('auth.enterCredentials')}
          </Text>
        </View>

        <View style={styles.form}>
          {/* Username Field */}
          <View style={styles.inputGroup}>
            <Text
              style={[
                styles.label,
                {
                  color: theme.colors.textPrimary,
                  fontSize: theme.typography.fontSize.sm,
                },
              ]}
            >
              {t('auth.username')}
            </Text>
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: errors.username
                        ? theme.colors.error
                        : theme.colors.border,
                      color: theme.colors.textPrimary,
                      fontSize: theme.typography.fontSize.md,
                      borderRadius: theme.borderRadius.md,
                    },
                  ]}
                  placeholder={t('auth.username')}
                  placeholderTextColor={theme.colors.placeholder}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              )}
            />
            {errors.username && (
              <Text
                style={[
                  styles.errorText,
                  {
                    color: theme.colors.error,
                    fontSize: theme.typography.fontSize.xs,
                  },
                ]}
              >
                {t(errors.username.message || 'validation.required')}
              </Text>
            )}
          </View>

          {/* Password Field */}
          <View style={styles.inputGroup}>
            <Text
              style={[
                styles.label,
                {
                  color: theme.colors.textPrimary,
                  fontSize: theme.typography.fontSize.sm,
                },
              ]}
            >
              {t('auth.password')}
            </Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: errors.password
                        ? theme.colors.error
                        : theme.colors.border,
                      color: theme.colors.textPrimary,
                      fontSize: theme.typography.fontSize.md,
                      borderRadius: theme.borderRadius.md,
                    },
                  ]}
                  placeholder={t('auth.password')}
                  placeholderTextColor={theme.colors.placeholder}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  secureTextEntry
                />
              )}
            />
            {errors.password && (
              <Text
                style={[
                  styles.errorText,
                  {
                    color: theme.colors.error,
                    fontSize: theme.typography.fontSize.xs,
                  },
                ]}
              >
                {t(errors.password.message || 'validation.required', {
                  min: 6,
                })}
              </Text>
            )}
          </View>

          {/* Error Message */}
          {error && (
            <View
              style={[
                styles.errorContainer,
                {
                  backgroundColor: `${theme.colors.error}15`,
                  borderRadius: theme.borderRadius.md,
                },
              ]}
            >
              <Text
                style={[
                  styles.apiError,
                  {
                    color: theme.colors.error,
                    fontSize: theme.typography.fontSize.sm,
                  },
                ]}
              >
                {t('auth.loginError')}
              </Text>
            </View>
          )}

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.borderRadius.md,
              },
              isLoading && { opacity: 0.7 },
            ]}
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={theme.colors.textInverse} />
            ) : (
              <Text
                style={[
                  styles.buttonText,
                  {
                    color: theme.colors.textInverse,
                    fontSize: theme.typography.fontSize.lg,
                  },
                ]}
              >
                {t('auth.loginButton')}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    opacity: 0.8,
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  errorText: {
    marginTop: 4,
  },
  errorContainer: {
    padding: 12,
    marginVertical: 8,
  },
  apiError: {
    textAlign: 'center',
  },
  button: {
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    fontWeight: '600',
  },
});
