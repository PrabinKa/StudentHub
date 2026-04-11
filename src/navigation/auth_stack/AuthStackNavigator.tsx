import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../../screens/auth/LoginScreen';
import { AuthStackParamList } from '../types';
import { useTheme } from '../../context/ThemeContext';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStackNavigator = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      id='AuthStack'
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default AuthStackNavigator;
