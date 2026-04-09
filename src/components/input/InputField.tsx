import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { colors } from '../../theme/colors';
import { verticalScale, moderateScale } from 'react-native-size-matters';
import { useTheme } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { getFontSize } from '../../theme/fonts';

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  showPasswordToggle?: boolean;
  onTogglePassword?: () => void;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  secureTextEntry,
  showPasswordToggle = false,
  onTogglePassword,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {!!label && (
        <Text style={[styles.label, { color: theme.textPrimary }]}>
          {label}
        </Text>
      )}
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.background,
            borderColor: theme.border,
            alignItems: rest?.multiline ? 'flex-start' : 'center',
          },
          isFocused && styles.inputWrapperFocused,
          error && styles.inputWrapperError,
        ]}
      >
        <TextInput
          style={[
            styles.input,
            {
              color: theme.textPrimary,
              height: rest?.multiline ? verticalScale(90) : verticalScale(46),
              textAlignVertical: rest.multiline ? 'top' : 'center',
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={'#374151'}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          cursorColor={colors.blue500}
          {...rest}
        />
        {showPasswordToggle && (
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={onTogglePassword}
          >
            <Text style={styles.toggleButtonText}>
              {secureTextEntry ? (
                <Ionicons name="eye" size={20} color={theme.textPrimary} />
              ) : (
                <Ionicons name="eye-off" size={20} color={theme.textPrimary} />
              )}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <Text style={[styles.errorTextStyle, { color: theme.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: moderateScale(20),
    gap: moderateScale(8),
  },
  label: {
    fontSize: getFontSize(14),
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    overflow: 'hidden',
  },
  inputWrapperFocused: {
    borderColor: colors.blue600,
    borderWidth: 1,
  },
  inputWrapperError: {
    borderColor: colors.error500,
  },
  input: {
    flex: 1,
    paddingHorizontal: moderateScale(10),
    fontSize: getFontSize(14),
  },
  toggleButton: {
    paddingHorizontal: moderateScale(16),
    justifyContent: 'center',
  },
  toggleButtonText: {
    fontSize: getFontSize(20),
  },
  errorTextStyle: {
    fontSize: getFontSize(12),
    fontWeight: 'bold',
  },
});
