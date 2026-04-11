import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '../../utils/navigationRef';
import AuthStackNavigator from '../auth_stack/AuthStackNavigator';
import MainStackNavigator from '../main_stack/MainStackNavigator';
import SplashScreen from '../../screens/splash/SplashScreen';
import { RootStackParamList } from '../types';
import { useTheme } from '../../context/ThemeContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const { theme } = useTheme();
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        id='RootNav'
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name='SpalshScreen' component={SplashScreen} />
        <Stack.Screen name="AuthStack" component={AuthStackNavigator} />
        <Stack.Screen name="MainStack" component={MainStackNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
