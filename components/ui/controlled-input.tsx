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
        <View style={[{ marginBottom: 16 }, containerStyle]}>
          {label && (
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
              {label}
            </Text>
          )}
          <TextInput
            style={[
              {
                borderWidth: 1,
                borderColor: error ? '#ef4444' : '#d1d5db',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 16,
                backgroundColor: '#ffffff',
                color: '#111827',
              },
              style
            ]}
            placeholderTextColor="#9ca3af"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            {...props}
          />
          {error && (
            <Text style={{ fontSize: 14, color: '#ef4444', marginTop: 4 }}>
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}
