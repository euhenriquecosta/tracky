import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
  textStyle,
  className = '',
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary-600 active:bg-primary-700';
      case 'secondary':
        return 'bg-transparent border border-primary-600 active:bg-primary-50';
      case 'danger':
        return 'bg-danger-500 active:bg-danger-600';
      case 'success':
        return 'bg-success-500 active:bg-success-600';
      default:
        return 'bg-primary-600 active:bg-primary-700';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 min-h-8';
      case 'md':
        return 'px-4 py-2.5 min-h-11';
      case 'lg':
        return 'px-6 py-3.5 min-h-13';
      default:
        return 'px-4 py-2.5 min-h-11';
    }
  };

  const getTextVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'text-white';
      case 'secondary':
        return 'text-primary-600';
      case 'danger':
        return 'text-white';
      case 'success':
        return 'text-white';
      default:
        return 'text-white';
    }
  };

  const getTextSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  const buttonClasses = [
    'rounded-lg items-center justify-center flex-row',
    getVariantClasses(),
    getSizeClasses(),
    disabled && 'opacity-50',
    className,
  ].join(' ');

  const textClasses = [
    'font-semibold text-center',
    getTextVariantClasses(),
    getTextSizeClasses(),
    disabled && 'text-gray-400',
  ].join(' ');

  const defaultButtonStyle = {
    borderRadius: 8,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    flexDirection: 'row' as const,
    backgroundColor: variant === 'primary' ? '#2563eb' :
      variant === 'secondary' ? 'transparent' :
        variant === 'danger' ? '#ef4444' : '#22c55e',
    borderWidth: variant === 'secondary' ? 1 : 0,
    borderColor: variant === 'secondary' ? '#2563eb' : 'transparent',
    paddingHorizontal: size === 'sm' ? 12 : size === 'lg' ? 24 : 16,
    paddingVertical: size === 'sm' ? 6 : size === 'lg' ? 14 : 10,
    minHeight: size === 'sm' ? 32 : size === 'lg' ? 52 : 44,
    opacity: disabled ? 0.5 : 1,
  };

  const defaultTextStyle = {
    fontWeight: '600' as const,
    textAlign: 'center' as const,
    color: variant === 'secondary' ? '#2563eb' : '#ffffff',
    fontSize: size === 'sm' ? 14 : size === 'lg' ? 18 : 16,
  };

  return (
    <TouchableOpacity
      style={[defaultButtonStyle, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#FFFFFF' : '#2563eb'}
          size="small"
        />
      ) : (
        <Text style={[defaultTextStyle, textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};