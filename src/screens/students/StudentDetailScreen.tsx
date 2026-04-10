import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Alert, Keyboard, KeyboardEvent, KeyboardAvoidingView, Platform } from 'react-native';
import { AppModal, ScreenWrapper } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { useStudentStore } from '../../store/useStudentStore';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Student } from '../../data/students';
import * as studentService from '../../services/studentService';
import { calculateAttendance } from '../../utils/calculateAttendance';

interface StudentDetailScreenProps {
  route?: { params?: { studentId: string } };
}

type ModalType = 'error' | 'success' | 'info';

const StudentDetailScreen: React.FC<StudentDetailScreenProps> = ({ route }) => {
  const { theme, isDarkMode } = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const { updateNotes } = useStudentStore();
  const studentId = route?.params?.studentId;

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState('');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isSavedModalVisible, setIsSavedModalVisible] = useState(false);
  const [modalType, setModalType] = useState<ModalType>("success");
  const [modalMessage, setModalMessage] = useState<string>('');

  useEffect(() => {
    const loadStudent = async () => {
      if (!studentId) return;
      try {
        const data = await studentService.getStudentById(studentId);
        setStudent(data);
        if (data) {
          const savedNotes = await studentService.getStudentNotes(studentId);
          setNotes(savedNotes || data.notes);
        }
      } catch (err) {
        console.error('Error loading student:', err);
      } finally {
        setLoading(false);
      }
    };
    loadStudent();
  }, [studentId]);

  //Scrolls screens up to make Note Textinput visible when keyboard opens
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (e: KeyboardEvent) => {
      setKeyboardHeight(e.endCoordinates.height);

      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({
          y: 9999,
          animated: true,
        });
      });
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);



  const handleSaveNotes = async () => {
    if (!student) return;
    setIsSaving(true);
    try {
      await updateNotes(student.id, notes);
      setIsEditingNotes(false);
      setIsSavedModalVisible(true);
      setModalType("success");
      setModalMessage('Notes saved successfully')
    } catch (err) {
      console.log(err);
      setIsSavedModalVisible(true);
      setModalType("error")
      setModalMessage('Failed to save notes')
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <ScreenWrapper>
        <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading...</Text>
        </View>
      </ScreenWrapper>
    );
  }

  if (!student) {
    return (
      <ScreenWrapper>
        <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Student not found</Text>
        </View>
      </ScreenWrapper>
    );
  }

  const attendance = calculateAttendance(student);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]} >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingBottom: keyboardHeight + verticalScale(20)
          }}
        >
          <View style={[styles.header, { backgroundColor: theme.card }]}>
            <View style={[styles.avatarContainer, { backgroundColor: theme.primary }]}>
              <Text style={styles.avatarText}>
                {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </Text>
            </View>
            <Text style={[styles.name, { color: theme.textPrimary }]}>{student.name}</Text>
            {student.course && (
              <View style={[styles.courseBadge, { backgroundColor: theme.primary + '20' }]}>
                <Text style={[styles.courseText, { color: theme.primary }]}>{student.course.name}</Text>
              </View>
            )}
          </View>

          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Contact Information</Text>
            <View style={styles.infoRow}>
              <Ionicons name="mail-outline" size={moderateScale(20)} color={theme.textSecondary} />
              <Text style={[styles.infoText, { color: theme.textSecondary }]}>{student.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="call-outline" size={moderateScale(20)} color={theme.textSecondary} />
              <Text style={[styles.infoText, { color: theme.textSecondary }]}>{student.phone}</Text>
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Attendance</Text>
            <View style={styles.attendanceContainer}>
              <Text style={[styles.attendancePercentage, { color: attendance >= 75 ? theme.success : attendance >= 50 ? theme.warning : theme.error }]}>
                {attendance}%
              </Text>
              <View style={styles.attendanceBar}>
                <View style={[styles.attendanceFill, { width: `${attendance}%`, backgroundColor: attendance >= 75 ? theme.success : attendance >= 50 ? theme.warning : theme.error }]} />
              </View>
            </View>
            <Text style={[styles.attendanceLabel, { color: theme.textSecondary }]}>
              {student.attendance.filter(a => a.present).length} of {student.attendance.length} classes
            </Text>
          </View>

          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Attendance History</Text>
            {student.attendance.map((record, index) => (
              <View key={index} style={styles.historyRow}>
                <Text style={[styles.historyDate, { color: theme.textSecondary }]}>{record.date}</Text>
                <View style={[styles.historyStatus, { backgroundColor: record.present ? theme.success + '20' : theme.error + '20' }]}>
                  <Text style={[styles.historyStatusText, { color: record.present ? theme.success : theme.error }]}>
                    {record.present ? 'Present' : 'Absent'}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <View style={styles.notesHeader}>
              <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Notes</Text>
              <TouchableOpacity onPress={() => isEditingNotes ? handleSaveNotes() : setIsEditingNotes(true)}>
                <Text style={[styles.editButton, { color: theme.primary }]}>
                  {isEditingNotes ? (isSaving ? 'Saving...' : 'Save') : 'Edit'}
                </Text>
              </TouchableOpacity>
            </View>
            {isEditingNotes ? (
              <TextInput
                style={[styles.notesInput, { backgroundColor: theme.background, color: theme.textPrimary, borderColor: theme.border }]}
                multiline
                numberOfLines={4}
                value={notes}
                onChangeText={setNotes}
                placeholder="Add notes about this student..."
                placeholderTextColor={theme.textSecondary}
              />
            ) : (
              <Text style={[styles.notesText, { color: theme.textSecondary }]}>
                {notes || 'No notes added'}
              </Text>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <AppModal
        isVisible={isSavedModalVisible}
        message={modalMessage}
        type={modalType}
        isDarkMode={isDarkMode}
        onConfirm={() => {
          setIsSavedModalVisible(false);
          setModalType("success");
          setModalMessage('');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: moderateScale(15),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: getFontSize(16),
  },
  header: {
    alignItems: 'center',
    padding: moderateScale(20),
    borderRadius: moderateScale(16),
    marginVertical: moderateScale(16),

  },
  avatarContainer: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(12),
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: getFontSize(28),
    fontWeight: '700',
  },
  name: {
    fontSize: getFontSize(22),
    fontWeight: '700',
    marginBottom: moderateScale(8),
  },
  courseBadge: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  courseText: {
    fontSize: getFontSize(14),
    fontWeight: '600',
  },
  section: {
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    marginBottom: moderateScale(16),
  },
  sectionTitle: {
    fontSize: getFontSize(18),
    fontWeight: '700',
    marginBottom: moderateScale(12),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(10),
  },
  infoText: {
    fontSize: getFontSize(15),
    marginLeft: moderateScale(12),
    flex: 1,
  },
  attendanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(8),
  },
  attendancePercentage: {
    fontSize: getFontSize(32),
    fontWeight: '700',
    marginRight: moderateScale(16),
    width: moderateScale(90),
  },
  attendanceBar: {
    flex: 1,
    height: verticalScale(8),
    backgroundColor: '#E5E7EB',
    borderRadius: moderateScale(4),
    overflow: 'hidden',
  },
  attendanceFill: {
    height: '100%',
    borderRadius: moderateScale(4),
  },
  attendanceLabel: {
    fontSize: getFontSize(13),
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: verticalScale(8),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  historyDate: {
    fontSize: getFontSize(14),
  },
  historyStatus: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
  },
  historyStatusText: {
    fontSize: getFontSize(12),
    fontWeight: '600',
  },
  notesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(12),
  },
  editButton: {
    fontSize: getFontSize(14),
    fontWeight: '600',
  },
  notesText: {
    fontSize: getFontSize(15),
    lineHeight: moderateScale(22),
  },
  notesInput: {
    borderWidth: 1,
    borderRadius: moderateScale(12),
    padding: moderateScale(12),
    fontSize: getFontSize(15),
    minHeight: moderateScale(100),
    textAlignVertical: 'top',
  },
});

export default StudentDetailScreen;