import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StudentListScreen from '../../screens/students/StudentListScreen';
import StudentDetailScreen from '../../screens/students/StudentDetailScreen';
import AttendenceScreen from '../../screens/attendence/AttendenceScreen';
import CourseListScreen from '../../screens/courses/CourseListScreen';
import NotesScreen from '../../screens/notes/NotesScreen';
import Ionicons from '@expo/vector-icons/Ionicons';
import { IconName } from '../../types/icon';
import { useTheme } from '../../context/ThemeContext';
import { verticalScale } from 'react-native-size-matters';

type TabParamList = {
    StudentListTab: undefined;
    AttendenceModule: undefined;
    CourseList: undefined;
    Notes: undefined;
};

type StudentStackParamList = {
    StudentList: undefined;
    StudentDetail: { studentId: string };
};

const Tab = createBottomTabNavigator<TabParamList>();
const StudentStack = createNativeStackNavigator<StudentStackParamList>();

const StudentStackNavigator = () => {
    const { theme } = useTheme();
    return (
        <StudentStack.Navigator
            screenOptions={{
                headerShown: true,
                headerStyle: { backgroundColor: theme.background },
                headerTintColor: theme.textPrimary,
                headerShadowVisible: false,
            }}
        >
            <StudentStack.Screen 
                name="StudentList" 
                component={StudentListScreen} 
                options={{ headerShown: false }}
            />
            <StudentStack.Screen 
                name="StudentDetail" 
                component={StudentDetailScreen} 
                options={{ 
                    headerShown: true,
                    title: 'Student Details',
                    headerBackTitle: 'Back',
                }}
            />
        </StudentStack.Navigator>
    );
};

const BottomTabNavigator = () => {
    const insets = useSafeAreaInsets();
    const { theme } = useTheme();

    return (
        <Tab.Navigator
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
                        case 'StudentListTab':
                            iconName = focused ? 'people' : 'people-outline';
                            break;
                        case 'AttendenceModule':
                            iconName = focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline';
                            break;
                        case 'CourseList':
                            iconName = focused ? 'book' : 'book-outline';
                            break;
                        case 'Notes':
                            iconName = focused ? 'document-text' : 'document-text-outline';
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
            <Tab.Screen name="StudentListTab" component={StudentStackNavigator} options={{ tabBarLabel: 'Students' }} />
            <Tab.Screen name='AttendenceModule' component={AttendenceScreen} options={{ tabBarLabel: 'Attendence' }} />
            <Tab.Screen
                name="CourseList"
                component={CourseListScreen}
                options={{ tabBarLabel: 'Courses' }}
            />
            <Tab.Screen name="Notes" component={NotesScreen} />
        </Tab.Navigator>
    );
};

export default BottomTabNavigator;
