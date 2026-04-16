import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors, ThemeColors } from './colors';
import { spacing, borderRadius, shadow } from './spacing';
import { fontFamily, fontSize, textVariants } from './typography';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface Theme {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  shadow: typeof shadow;
  fontFamily: typeof fontFamily;
  fontSize: typeof fontSize;
  textVariants: typeof textVariants;
}

interface ThemeContextValue {
  theme: Theme;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');

  const isDark = themeMode === 'system'
    ? systemColorScheme === 'dark'
    : themeMode === 'dark';

  const theme: Theme = {
    mode: themeMode,
    isDark,
    colors: isDark ? darkColors : lightColors,
    spacing,
    borderRadius,
    shadow,
    fontFamily,
    fontSize,
    textVariants,
  };

  const handleSetThemeMode = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setThemeMode: handleSetThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): Theme => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context.theme;
};

export const useThemeActions = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeActions must be used within ThemeProvider');
  }
  return { setThemeMode: context.setThemeMode };
};
