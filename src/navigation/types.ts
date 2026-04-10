export type AuthStackParamList = {
  Login: undefined;
};

export type TabParamList = {
  StudentList: undefined;
  AttendanceModule: undefined;
  CourseList: undefined;
  Settings: undefined;
};

export type MainStackParamList = {
  BottomTab: undefined;
  StudentDetail: { studentId: string };
  CourseStudents: { courseId: string; courseName: string };
};

export type RootStackParamList = {
  SpalshScreen: undefined;
  AuthStack: undefined;
  MainStack: undefined;
};

export type RootStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<RootStackParamList>;
export type MainStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<MainStackParamList>;
export type AuthStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<AuthStackParamList>;
export type TabNavigationProp = import('@react-navigation/bottom-tabs').BottomTabNavigationProp<TabParamList>;

export type RootStackScreenProps<T extends keyof RootStackParamList> = import('@react-navigation/native-stack').NativeStackScreenProps<RootStackParamList, T>;
export type MainStackScreenProps<T extends keyof MainStackParamList> = import('@react-navigation/native-stack').NativeStackScreenProps<MainStackParamList, T>;
export type AuthStackScreenProps<T extends keyof AuthStackParamList> = import('@react-navigation/native-stack').NativeStackScreenProps<AuthStackParamList, T>;
export type TabScreenProps<T extends keyof TabParamList> = import('@react-navigation/bottom-tabs').BottomTabScreenProps<TabParamList, T>;