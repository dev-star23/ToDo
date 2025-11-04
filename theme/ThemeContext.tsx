import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Theme } from '../types';

interface ThemeContextType {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const lightTheme: Theme = {
    background: '#FAFAFA',
    headerBackground: '#667EEA',
    cardBackground: '#FFFFFF',
    text: '#484B6A',
    textSecondary: '#9394A5',
    textCompleted: '#D1D2DA',
    border: '#E4E5F1',
    checkboxBorder: '#D1D2DA',
    checkboxChecked: '#C058F3',
    filterActive: '#3A7BFD',
    inputBackground: '#FFFFFF',
  };

  const darkTheme: Theme = {
    background: '#161722',
    headerBackground: '#667EEA',
    cardBackground: '#25273C',
    text: '#CACDE8',
    textSecondary: '#777A92',
    textCompleted: '#4D5066',
    border: '#393A4C',
    checkboxBorder: '#393A4C',
    checkboxChecked: '#C058F3',
    filterActive: '#3A7BFD',
    inputBackground: '#25273C',
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

