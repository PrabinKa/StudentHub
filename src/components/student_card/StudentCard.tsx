import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useTheme } from '../../context/ThemeContext';
import { getFontSize } from '../../theme/fonts';
import { Course } from '../../data/courses';
import { Student } from '../../data/students';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import Animated, { LinearTransition } from 'react-native-reanimated';

interface StudentCardProps {
    attendance: number;
    course: Course;
    item: Student;
    index?: number;
}

type StudentCardNavigationProp =
    NativeStackNavigationProp<MainStackParamList>;

export const StudentCard: React.FC<StudentCardProps> = ({
    attendance, course, item, index
}) => {
    const { theme } = useTheme();
    const navigation = useNavigation<StudentCardNavigationProp>();

    console.log('I AM STUDENT CARD')

    return (
        <Animated.View
            layout={LinearTransition}
        >
            <TouchableOpacity
                style={[styles.card, { backgroundColor: theme.card }]}
                onPress={() => navigation?.navigate('StudentDetail', { studentId: item.id })}
                activeOpacity={0.8}
            >
                <View style={[styles.avatarContainer, { backgroundColor: theme.primary }]}>
                    <Text style={styles.avatarText}>
                        {item.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </Text>
                </View>
                <View style={styles.cardContent}>
                    <Text style={[styles.studentName, { color: theme.textPrimary }]}>{item.name}</Text>
                    <Text style={[styles.courseName, { color: theme.textSecondary }]}>
                        {course?.name || 'No course'}
                    </Text>
                    <View style={styles.attendanceContainer}>
                        <View style={[styles.attendanceBadge, { backgroundColor: theme.background }]}>
                            <Ionicons
                                name={attendance >= 75 ? 'checkmark-circle' : attendance >= 50 ? 'alert-circle' : 'close-circle'}
                                size={moderateScale(14)}
                                color={attendance >= 75 ? theme.success : attendance >= 50 ? theme.warning : theme.error}
                            />
                            <Text style={[styles.attendanceText, { color: theme.textSecondary }]}>
                                {attendance}% Attendance
                            </Text>
                        </View>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={moderateScale(20)} color={theme.textSecondary} />
            </TouchableOpacity>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: moderateScale(16),
        borderRadius: moderateScale(16),
        marginBottom: moderateScale(12),
    },
    avatarContainer: {
        width: moderateScale(50),
        height: moderateScale(50),
        borderRadius: moderateScale(25),
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#FFFFFF',
        fontSize: getFontSize(18),
        fontWeight: '700',
    },
    cardContent: {
        flex: 1,
        marginLeft: moderateScale(14),
        marginRight: moderateScale(8),
    },
    studentName: {
        fontSize: getFontSize(16),
        fontWeight: '700',
        marginBottom: verticalScale(2),
    },
    courseName: {
        fontSize: getFontSize(13),
        marginBottom: verticalScale(6),
    },
    attendanceContainer: {
        flexDirection: 'row',
    },
    attendanceBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: moderateScale(10),
        paddingVertical: verticalScale(4),
        borderRadius: moderateScale(12),
    },
    attendanceText: {
        fontSize: getFontSize(12),
        marginLeft: verticalScale(4),
    },
})

