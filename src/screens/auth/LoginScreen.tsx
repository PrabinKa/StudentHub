import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Ionicons } from '@expo/vector-icons';
import { ButtonComponent, InputField } from '../../components';
import { moderateScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import { useTheme } from '../../context/ThemeContext';
import { loginSchema } from '../../schemas/LoginSchema';
import { z } from 'zod';
import { storeData } from '../../utils/storage';

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginScreenProps {
  navigation?: any;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const [loginError, setLoginError] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    if (data.username === 'admin' && data.password === '123456') {
      setLoginError('');
      await storeData('authToken', 'msbdcue9493r8d39dn239e3nd38dxj389d');
      // Navigate to main stack (replace with your navigation)
      navigation?.replace('MainStack');
    } else {
      setLoginError('Invalid username or password');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={{ alignItems: 'center', gap: moderateScale(50) }}>
              <Text style={[styles.welcomeTextStyles, { color: theme.textPrimary }]}>
                Welcome Back
              </Text>
              <View style={{ gap: moderateScale(12), alignItems: 'center' }}>
                <View
                  style={{
                    backgroundColor: theme.primary,
                    padding: moderateScale(15),
                    borderRadius: 12,
                  }}
                >
                  <Ionicons name="checkmark-circle-outline" size={25} color="#FFF" />
                </View>
                <View style={{ gap: moderateScale(6), alignItems: 'center' }}>
                  <Text
                    style={{
                      color: theme.textPrimary,
                      fontSize: getFontSize(30),
                      fontWeight: '700',
                    }}
                  >
                    Login to StudentHub
                  </Text>
                </View>
              </View>
            </View>

            {/* Form Fields */}
            <View style={{ marginTop: moderateScale(30), gap: moderateScale(16) }}>
              {/* Username */}
              <Controller
                control={control}
                name="username"
                render={({ field: { value, onChange } }) => (
                  <InputField
                    label="Username"
                    value={value}
                    placeholder="Enter your username"
                    error={errors.username?.message}
                    onChangeText={onChange}
                  />
                )}
              />

              {/* Password */}
              <Controller
                control={control}
                name="password"
                render={({ field: { value, onChange } }) => (
                  <InputField
                    label="Password"
                    value={value}
                    placeholder="Enter your password"
                    secureTextEntry={secureTextEntry}
                    showPasswordToggle
                    onTogglePassword={() => setSecureTextEntry(!secureTextEntry)}
                    error={errors.password?.message}
                    onChangeText={onChange}
                  />
                )}
              />
            </View>

            {/* Login Error */}
            {!!loginError && (
              <Text style={[styles.errorTextStyle, { color: theme.error }]}>
                {loginError}
              </Text>
            )}

            {/* Submit Button */}
            <ButtonComponent
              label="Sign In"
              isLoading={false}
              onPress={handleSubmit(onSubmit)}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(15),
  },
  welcomeTextStyles: {
    fontSize: getFontSize(16),
    fontWeight: 'bold',
  },
  errorTextStyle: {
    fontSize: getFontSize(12),
    fontWeight: 'bold',
    marginBottom: moderateScale(10),
  },
});