/**
 * Custom Text Component
 * Uses theme typography and colors
 */

import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
} from 'react-native';
import { useTheme } from '@/theme';

type TextVariant = 'body' | 'heading' | 'caption' | 'label';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: 'primary' | 'secondary' | 'disabled' | 'inverse' | 'error';
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color = 'primary',
  style,
  children,
  ...props
}) => {
  const { theme } = useTheme();

  const getColor = () => {
    switch (color) {
      case 'primary':
        return theme.colors.textPrimary;
      case 'secondary':
        return theme.colors.textSecondary;
      case 'disabled':
        return theme.colors.textDisabled;
      case 'inverse':
        return theme.colors.textInverse;
      case 'error':
        return theme.colors.error;
      default:
        return theme.colors.textPrimary;
    }
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'heading':
        return {
          fontSize: theme.typography.fontSize.xl,
          fontWeight: 'bold' as const,
          lineHeight:
            theme.typography.fontSize.xl * theme.typography.lineHeight.tight,
        };
      case 'caption':
        return {
          fontSize: theme.typography.fontSize.xs,
          lineHeight:
            theme.typography.fontSize.xs * theme.typography.lineHeight.normal,
        };
      case 'label':
        return {
          fontSize: theme.typography.fontSize.sm,
          fontWeight: '500' as const,
          lineHeight:
            theme.typography.fontSize.sm * theme.typography.lineHeight.normal,
        };
      case 'body':
      default:
        return {
          fontSize: theme.typography.fontSize.md,
          lineHeight:
            theme.typography.fontSize.md * theme.typography.lineHeight.normal,
        };
    }
  };

  return (
    <RNText
      style={[styles.base, { color: getColor() }, getVariantStyle(), style]}
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: 'System',
  },
});
