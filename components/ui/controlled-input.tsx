import React from 'react';
import {
  TextInput,
  View,
  Text,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';

interface ControlledInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  control: Control<TFieldValues>;
  name: TName;
  label?: string;
  containerStyle?: ViewStyle;
  className?: string;
  inputClassName?: string;
}

export function ControlledInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  control,
  name,
  label,
  containerStyle,
  style,
  className = '',
  inputClassName = '',
  ...props
}: ControlledInputProps<TFieldValues, TName>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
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
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            {...props}
          />
          {error && (
            <Text className="text-sm text-danger-500 mt-1">
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}
