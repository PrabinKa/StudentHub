import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useMemo,
  useEffect,
  useCallback,
} from 'react';
import { lightTheme, darkTheme } from '../theme/theme';
import { useColorScheme } from 'react-native';
import { storeData, getData } from '../utils/storage';

const THEME_KEY = 'theme';

export interface Theme {
  mode: string;
  background: string;
  surface: string;
  card: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  primary: string;
  success: string;
  warning: string;
  error: string;
  skeletonBase: string;
  skeletonHighlight: string;
}

interface ThemeContextType {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: (isDark: boolean) => void;
  isSystemTheme: boolean;
  systemTheme: () => void;
  isLoaded: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(() => systemColorScheme === 'light' ? false : true);
  const [isSystemTheme, setIsSystemTheme] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const theme: Theme = isDarkMode ? darkTheme : lightTheme;

  useEffect(() => {
    const loadTheme = async () => {
      const stored = await getData<{ isDarkMode: boolean; isSystemTheme: boolean }>(THEME_KEY);
      if (stored) {
        setIsDarkMode(stored.isDarkMode);
        setIsSystemTheme(stored.isSystemTheme);
      }
      setIsLoaded(true);
    };
    loadTheme();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      storeData(THEME_KEY, { isDarkMode, isSystemTheme });
    }
  }, [isDarkMode, isSystemTheme, isLoaded]);

  const toggleTheme = useCallback((isDark: boolean) => {
    setIsDarkMode(isDark);
    setIsSystemTheme(false);
  }, []);

  useEffect(() => {
    if (isSystemTheme && systemColorScheme) {
      if (systemColorScheme === 'dark') {
        setIsDarkMode(true);
      } else {
        setIsDarkMode(false);
      }
    }
  }, [systemColorScheme, isSystemTheme]);

  const systemTheme = useCallback(() => {
    if (systemColorScheme === 'dark') {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }

    setIsSystemTheme(true);
  }, []);

  const currentValue = useMemo(
    () => ({
      theme,
      isDarkMode,
      toggleTheme,
      isSystemTheme,
      systemTheme,
      isLoaded,
    }),
    [theme, isDarkMode, toggleTheme, isSystemTheme, systemTheme, isLoaded],
  );

  return (
    <ThemeContext.Provider value={currentValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
