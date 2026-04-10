import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StudentListScreen from '../../screens/students/StudentListScreen';
import AttendenceScreen from '../../screens/attendence/AttendenceScreen';
import CourseListScreen from '../../screens/courses/CourseListScreen';
import Ionicons from '@expo/vector-icons/Ionicons';
import { IconName } from '../../types/icon';
import { useTheme } from '../../context/ThemeContext';
import { verticalScale } from 'react-native-size-matters';
import { TabParamList } from '../types';
import SettingsScreen from '../../screens/settings/SettingsScreen';

const Tab = createBottomTabNavigator<TabParamList>();


const BottomTabNavigator = () => {
    const insets = useSafeAreaInsets();
    const { theme } = useTheme();

    return (
        <Tab.Navigator
            id='BottomTabNav'
            screenOptions={({
                route,
            }: {
                route: RouteProp<TabParamList, keyof TabParamList>;
            }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.background,
                    height: insets.bottom + verticalScale(55),
                },
                tabBarIcon: ({
                    focused,
                    color,
                    size,
                }: {
                    focused: boolean;
                    color: string;
                    size: number;
                }) => {
                    let iconName: IconName;

                    switch (route.name) {
                        case 'StudentList':
                            iconName = focused ? 'people' : 'people-outline';
                            break;
                        case 'AttendanceModule':
                            iconName = focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline';
                            break;
                        case 'CourseList':
                            iconName = focused ? 'book' : 'book-outline';
                            break;
                        case 'Settings':
                            iconName = focused ? 'settings' : 'settings-outline';
                            break;
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.textPrimary,
                tabBarInactiveTintColor: theme.textSecondary,
                tabBarButton: props => (
                    <TouchableOpacity {...(props as any)} activeOpacity={1} />
                ),
            })}
        >
            <Tab.Screen name="StudentList" component={StudentListScreen} options={{ tabBarLabel: 'Students' }} />
            <Tab.Screen name='AttendanceModule' component={AttendenceScreen} options={{ tabBarLabel: 'Attendance' }} />
            <Tab.Screen
                name="CourseList"
                component={CourseListScreen}
                options={{ tabBarLabel: 'Courses' }}
            />
            <Tab.Screen name='Settings' component={SettingsScreen} />
        </Tab.Navigator>
    );
};

export default BottomTabNavigator;
