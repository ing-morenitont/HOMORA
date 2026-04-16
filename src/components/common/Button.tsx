import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  fullWidth = true,
}) => {
  const theme = useTheme();

  const sizes = {
    sm: { height: 40, paddingH: 16, fontSize: theme.fontSize.sm },
    md: { height: 52, paddingH: 24, fontSize: theme.fontSize.base },
    lg: { height: 60, paddingH: 32, fontSize: theme.fontSize.md },
  };

  const s = sizes[size];

  const isDisabled = disabled || loading;

  const baseStyle: ViewStyle = {
    height: s.height,
    paddingHorizontal: s.paddingH,
    borderRadius: theme.borderRadius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...(fullWidth && { width: '100%' }),
    ...(isDisabled && { opacity: 0.5 }),
  };

  const textColor: Record<typeof variant, string> = {
    primary: theme.colors.onPrimary,
    secondary: theme.colors.onSecondary,
    outline: theme.colors.primary,
    ghost: theme.colors.primary,
    danger: theme.colors.onPrimary,
  };

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.8}
        style={[{ borderRadius: theme.borderRadius.xl, overflow: 'hidden', ...(fullWidth && { width: '100%' }) }, style]}
      >
        <LinearGradient
          colors={[theme.colors.primaryLight, theme.colors.primary, theme.colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={baseStyle}
        >
          {loading ? (
            <ActivityIndicator color={theme.colors.onPrimary} size="small" />
          ) : (
            <>
              {leftIcon}
              <Text style={[{ fontFamily: theme.fontFamily.bold, fontSize: s.fontSize, color: textColor[variant] }, textStyle]}>
                {title}
              </Text>
              {rightIcon}
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.8}
        style={[{ borderRadius: theme.borderRadius.xl, overflow: 'hidden', ...(fullWidth && { width: '100%' }) }, style]}
      >
        <LinearGradient
          colors={[theme.colors.secondaryLight, theme.colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={baseStyle}
        >
          {loading ? (
            <ActivityIndicator color={theme.colors.onSecondary} size="small" />
          ) : (
            <>
              {leftIcon}
              <Text style={[{ fontFamily: theme.fontFamily.bold, fontSize: s.fontSize, color: textColor[variant] }, textStyle]}>
                {title}
              </Text>
              {rightIcon}
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const bgColors: Partial<Record<typeof variant, string>> = {
    outline: 'transparent',
    ghost: 'transparent',
    danger: theme.colors.error,
  };

  const borderColors: Partial<Record<typeof variant, string>> = {
    outline: theme.colors.primary,
    ghost: 'transparent',
    danger: 'transparent',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[
        baseStyle,
        {
          backgroundColor: bgColors[variant] ?? 'transparent',
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor: borderColors[variant] ?? 'transparent',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor[variant]} size="small" />
      ) : (
        <>
          {leftIcon}
          <Text style={[{ fontFamily: theme.fontFamily.bold, fontSize: s.fontSize, color: textColor[variant] }, textStyle]}>
            {title}
          </Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};
