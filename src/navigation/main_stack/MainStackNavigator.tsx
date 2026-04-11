import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from '../botom_nav/BottomTabNavigator';
import StudentDetailScreen from '../../screens/students/StudentDetailScreen';
import CourseDetailScreen from '../../screens/courses/CourseDetailScreen';
import { useTheme } from '../../context/ThemeContext';
import { MainStackParamList } from '../types';

const Stack = createNativeStackNavigator<MainStackParamList>();

const MainStackNavigator = () => {
  const { theme } = useTheme();
  return (
    <Stack.Navigator
      id='MainStack'
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen name="BottomTab" component={BottomTabNavigator} />
      <Stack.Screen name='StudentDetail' component={StudentDetailScreen} options={{
        headerShown: true,
        title: 'Student Details',
        headerBackTitle: 'Back',
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.textPrimary,
      }} />
      <Stack.Screen name='CourseStudents' component={CourseDetailScreen} options={{
        headerShown: true,
        headerBackTitle: 'Back',
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.textPrimary,
      }} />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
