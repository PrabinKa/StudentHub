import React from 'react';
import RootNavigator from './src/navigation/root_nav/RootNavigator';
import { ThemeProvider } from './src/context/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
          <RootNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
