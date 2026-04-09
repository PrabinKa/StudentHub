import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '../../utils/navigationRef';
import AuthStackNavigator from '../auth_stack/AuthStackNavigator';
import MainStackNavigator from '../main_stack/MainStackNavigator';
import SplashScreen from '../../screens/splash/SplashScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          animationDuration: 250,
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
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
