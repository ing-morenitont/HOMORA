import React, { useEffect } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme';
import { useAuthStore } from './src/store/authStore';
import RootNavigator from './src/navigation/RootNavigator';

// i18n
import './src/i18n';

// Suprimir warnings conocidos de RN durante desarrollo
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
  'ViewPropTypes will be removed',
]);

function AppContent() {
  const theme = useTheme();
  const { setInitialized } = useAuthStore();

  useEffect(() => {
    // TODO: Escuchar cambios de auth con Firebase
    // const unsubscribe = auth().onAuthStateChanged((firebaseUser) => {
    //   if (firebaseUser) {
    //     // Cargar datos del usuario desde Firestore
    //     setUser({ ...mapFirebaseUser(firebaseUser) });
    //   } else {
    //     setUser(null);
    //   }
    //   setInitialized(true);
    // });
    // return unsubscribe;

    // TEMPORAL: marcar como inicializado sin Firebase
    setTimeout(() => setInitialized(true), 100);
  }, []);

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
        translucent={false}
      />
      <RootNavigator />
    </>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
