import React from 'react';
import {
  TextInput,
  View,
  Text,
  TextInputProps,
  ViewStyle,
} from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  className?: string;
  inputClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  style,
  className = '',
  inputClassName = '',
  ...props
}) => {
  return (
    <View className={`mb-4 ${className}`} style={containerStyle}>
      {label && (
        <Text className="text-base font-semibold text-gray-900 mb-2">
          {label}
        </Text>
      )}
      <TextInput
        className={[
          'border border-gray-200 rounded-lg px-4 py-3 text-base bg-white text-gray-900',
          error && 'border-danger-500',
          inputClassName,
        ].join(' ')}
        style={style}
        placeholderTextColor="#9ca3af"
        {...props}
      />
      {error && (
        <Text className="text-sm text-danger-500 mt-1">
          {error}
        </Text>
      )}
    </View>
  );
};