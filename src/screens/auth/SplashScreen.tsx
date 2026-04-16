import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

const { width, height } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  const theme = useTheme();
  const { isInitialized, isAuthenticated } = useAuthStore();

  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Logo aparece y crece
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // Texto aparece
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (isInitialized) {
      setTimeout(() => {
        // La navegación la maneja RootNavigator automáticamente
      }, 2500);
    }
  }, [isInitialized]);

  return (
    <LinearGradient
      colors={[theme.colors.primaryDark, theme.colors.primary, '#9D6FFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Círculos decorativos */}
      <View style={[styles.decorCircle, styles.decorCircle1]} />
      <View style={[styles.decorCircle, styles.decorCircle2]} />
      <View style={[styles.decorCircle, styles.decorCircle3]} />

      {/* Logo y nombre */}
      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: logoOpacity, transform: [{ scale: logoScale }] },
        ]}
      >
        {/* Logo placeholder — icono de casa */}
        <View style={styles.logoIcon}>
          <Text style={styles.logoEmoji}>🏠</Text>
        </View>
      </Animated.View>

      <Animated.Text
        style={[styles.appName, { opacity: textOpacity, color: '#FFFFFF', fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize['3xl'] }]}
      >
        Homora
      </Animated.Text>

      <Animated.Text
        style={[styles.tagline, { opacity: taglineOpacity, color: 'rgba(255,255,255,0.75)', fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.md }]}
      >
        Tu hogar, tu equipo
      </Animated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  decorCircle1: {
    width: 300,
    height: 300,
    top: -100,
    right: -80,
  },
  decorCircle2: {
    width: 200,
    height: 200,
    bottom: -60,
    left: -60,
  },
  decorCircle3: {
    width: 150,
    height: 150,
    bottom: 100,
    right: -40,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoIcon: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  logoEmoji: {
    fontSize: 52,
  },
  appName: {
    letterSpacing: -1,
    marginBottom: 8,
  },
  tagline: {
    letterSpacing: 0.5,
  },
});
