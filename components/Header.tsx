import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

export const Header: React.FC = () => {
  const { theme, isDarkMode, toggleTheme } = useTheme();

  // Semi-transparent gradient overlay to blend with the image
  const gradientColors = isDarkMode
    ? ['rgba(102, 126, 234, 0.6)', 'rgba(118, 75, 162, 0.6)', 'rgba(102, 126, 234, 0.6)']
    : ['rgba(102, 126, 234, 0.5)', 'rgba(118, 75, 162, 0.5)'];

  // Use mobile images for mobile devices, desktop for web
  const backgroundImage = isDarkMode
    ? Platform.OS === 'web'
      ? require('../assets/desktop-dark.svg')
      : require('../assets/mobile-dark.svg')
    : Platform.OS === 'web'
    ? require('../assets/desktop-light.svg')
    : require('../assets/mobile-light.svg');

  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerBackground}>
        <Image
          source={backgroundImage}
          style={styles.headerImage}
          contentFit="cover"
        />
        <LinearGradient 
          colors={gradientColors} 
          style={styles.gradientOverlay}
          locations={[0, 0.5, 1]}
        >
          <View style={styles.headerContent}>
            <Text style={styles.title}>TODO</Text>
            <TouchableOpacity onPress={toggleTheme} style={styles.themeToggle}>
              {isDarkMode ? (
                <Ionicons name="sunny" size={26} color="#FFFFFF" />
              ) : (
                <Ionicons name="moon" size={26} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 280,
    width: '100%',
  },
  headerBackground: {
    flex: 1,
    position: 'relative',
  },
  headerImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-start',
    paddingTop: 60,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    letterSpacing: 15,
    color: '#FFFFFF',
  },
  themeToggle: {
    padding: 8,
  },
});

