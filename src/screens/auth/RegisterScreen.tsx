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
import { useTheme } from '../../theme';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

const { height } = Dimensions.get('window');

export default function RegisterScreen({ navigation }: any) {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'El nombre es requerido';
    if (!email) errs.email = 'El correo es requerido';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Correo inválido';
    if (!password) errs.password = 'La contraseña es requerida';
    else if (password.length < 6) errs.password = 'Mínimo 6 caracteres';
    if (password !== confirmPassword) errs.confirmPassword = 'Las contraseñas no coinciden';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // TODO: Firebase Auth createUserWithEmailAndPassword
      // const cred = await auth().createUserWithEmailAndPassword(email, password);
      // await cred.user.updateProfile({ displayName: name });
      // await firestore().collection('users').doc(cred.user.uid).set({ ... });
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Error', 'Error al crear la cuenta. Intenta de nuevo.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar backgroundColor={theme.colors.secondary} barStyle="light-content" />

      {/* Header coral */}
      <LinearGradient
        colors={['#C03010', theme.colors.secondary, theme.colors.secondaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Text style={{ fontSize: 24, color: '#FFFFFF' }}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerDecor1} />
        <View style={styles.headerDecor2} />

        <View style={styles.logoArea}>
          <Text style={{ fontSize: 52 }}>👤</Text>
          <Text
            style={{
              fontFamily: theme.fontFamily.extraBold,
              fontSize: theme.fontSize['2xl'],
              color: '#FFFFFF',
              letterSpacing: -0.5,
              marginTop: 8,
            }}
          >
            Crear cuenta
          </Text>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[styles.formContainer, { backgroundColor: theme.colors.background }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.lg, color: theme.colors.text, marginBottom: 4 }}>
            ¡Únete a Homora! 🏠
          </Text>
          <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, marginBottom: 28 }}>
            Crea tu cuenta y empieza a organizar tu hogar
          </Text>

          <Input
            label="Nombre completo"
            value={name}
            onChangeText={setName}
            placeholder="Juan García"
            autoCapitalize="words"
            leftIcon="account-outline"
            error={errors.name}
          />

          <Input
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            placeholder="tu@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon="email-outline"
            error={errors.email}
          />

          <Input
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            leftIcon="lock-outline"
            error={errors.password}
          />

          <Input
            label="Confirmar contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="••••••••"
            secureTextEntry
            leftIcon="lock-check-outline"
            error={errors.confirmPassword}
          />

          <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.xs, color: theme.colors.textTertiary, marginBottom: 24, textAlign: 'center' }}>
            Al registrarte aceptas los{' '}
            <Text style={{ color: theme.colors.primary, fontFamily: theme.fontFamily.semiBold }}>
              Términos y Condiciones
            </Text>
            {' '}y la{' '}
            <Text style={{ color: theme.colors.primary, fontFamily: theme.fontFamily.semiBold }}>
              Política de Privacidad
            </Text>
          </Text>

          <Button
            title="Crear cuenta"
            onPress={handleRegister}
            loading={loading}
            variant="secondary"
            style={{ marginBottom: 24 }}
          />

          <View style={styles.loginLinkRow}>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary }}>
              ¿Ya tienes cuenta?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.base, color: theme.colors.primary }}>
                Inicia sesión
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
    height: height * 0.28,
    justifyContent: 'flex-end',
    paddingBottom: 24,
    overflow: 'hidden',
  },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 20,
    zIndex: 10,
    padding: 8,
  },
  headerDecor1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -50,
    right: -30,
  },
  headerDecor2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    left: 40,
  },
  logoArea: {
    alignItems: 'center',
  },
  formContainer: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 32,
  },
  loginLinkRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 40,
  },
});
