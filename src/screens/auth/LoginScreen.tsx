import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

const { height } = Dimensions.get('window');

interface LoginScreenProps {
  navigation: any;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = 'El correo es requerido';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Correo inválido';
    if (!password) newErrors.password = 'La contraseña es requerida';
    else if (password.length < 6) newErrors.password = 'Mínimo 6 caracteres';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // TODO: Firebase Auth login
      // await auth().signInWithEmailAndPassword(email, password);
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Error', 'Error al iniciar sesión. Verifica tus datos.');
    }
  };

  const handleGoogleLogin = () => {
    // TODO: Google Sign-In
    Alert.alert('Próximamente', 'Google Sign-In se configura con Firebase.');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle="light-content"
      />

      {/* Header con gradiente */}
      <LinearGradient
        colors={[theme.colors.primaryDark, theme.colors.primary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        {/* Decoraciones */}
        <View style={styles.headerDecor1} />
        <View style={styles.headerDecor2} />

        <View style={styles.logoArea}>
          <View style={styles.logoIcon}>
            <Text style={{ fontSize: 36 }}>🏠</Text>
          </View>
          <Text
            style={{
              fontFamily: theme.fontFamily.extraBold,
              fontSize: theme.fontSize['2xl'],
              color: '#FFFFFF',
              letterSpacing: -0.5,
            }}
          >
            Homora
          </Text>
          <Text
            style={{
              fontFamily: theme.fontFamily.medium,
              fontSize: theme.fontSize.sm,
              color: 'rgba(255,255,255,0.7)',
              marginTop: 4,
            }}
          >
            Tu hogar, tu equipo
          </Text>
        </View>
      </LinearGradient>

      {/* Formulario */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[
            styles.formContainer,
            { backgroundColor: theme.colors.background },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text
            style={{
              fontFamily: theme.fontFamily.bold,
              fontSize: theme.fontSize.xl,
              color: theme.colors.text,
              marginBottom: 6,
            }}
          >
            ¡Bienvenido de vuelta! 👋
          </Text>
          <Text
            style={{
              fontFamily: theme.fontFamily.regular,
              fontSize: theme.fontSize.base,
              color: theme.colors.textSecondary,
              marginBottom: 28,
            }}
          >
            Inicia sesión para continuar
          </Text>

          <Input
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            placeholder="tu@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon="email-outline"
            error={errors.email}
            returnKeyType="next"
          />

          <Input
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            leftIcon="lock-outline"
            error={errors.password}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            style={{ alignSelf: 'flex-end', marginTop: -4, marginBottom: 28 }}
          >
            <Text
              style={{
                fontFamily: theme.fontFamily.semiBold,
                fontSize: theme.fontSize.sm,
                color: theme.colors.primary,
              }}
            >
              ¿Olvidaste tu contraseña?
            </Text>
          </TouchableOpacity>

          <Button
            title="Iniciar sesión"
            onPress={handleLogin}
            loading={loading}
            style={{ marginBottom: 16 }}
          />

          {/* Divider */}
          <View style={styles.divider}>
            <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
            <Text
              style={{
                fontFamily: theme.fontFamily.medium,
                fontSize: theme.fontSize.sm,
                color: theme.colors.textTertiary,
                marginHorizontal: 12,
              }}
            >
              o continúa con
            </Text>
            <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
          </View>

          {/* Google */}
          <TouchableOpacity
            onPress={handleGoogleLogin}
            style={[
              styles.googleBtn,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                ...theme.shadow.sm,
              },
            ]}
          >
            <Text style={{ fontSize: 20 }}>🔍</Text>
            <Text
              style={{
                fontFamily: theme.fontFamily.semiBold,
                fontSize: theme.fontSize.base,
                color: theme.colors.text,
              }}
            >
              Google
            </Text>
          </TouchableOpacity>

          {/* Register link */}
          <View style={styles.registerLinkRow}>
            <Text
              style={{
                fontFamily: theme.fontFamily.regular,
                fontSize: theme.fontSize.base,
                color: theme.colors.textSecondary,
              }}
            >
              ¿No tienes cuenta?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text
                style={{
                  fontFamily: theme.fontFamily.bold,
                  fontSize: theme.fontSize.base,
                  color: theme.colors.primary,
                }}
              >
                Regístrate
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: height * 0.32,
    justifyContent: 'flex-end',
    paddingBottom: 32,
    overflow: 'hidden',
  },
  headerDecor1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -40,
  },
  headerDecor2: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    left: 30,
  },
  logoArea: {
    alignItems: 'center',
  },
  logoIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  formContainer: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 32,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  registerLinkRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
    paddingBottom: 32,
  },
});
