import React from 'react';
import RootNavigator from './src/navigation/root_nav/RootNavigator';
import { ThemeProvider } from './src/context/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StudentProvider } from './src/store/StudentContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <StudentProvider>
          <RootNavigator />
        </StudentProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
