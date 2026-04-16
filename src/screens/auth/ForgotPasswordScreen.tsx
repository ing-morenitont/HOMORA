import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

const { height } = Dimensions.get('window');

export default function ForgotPasswordScreen({ navigation }: any) {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async () => {
    if (!email) { setError('El correo es requerido'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Correo inválido'); return; }
    setLoading(true);
    setError('');
    try {
      // TODO: await auth().sendPasswordResetEmail(email);
      setLoading(false);
      setSent(true);
    } catch {
      setLoading(false);
      setError('No se pudo enviar el correo. Verifica la dirección.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar backgroundColor={theme.colors.primaryDark} barStyle="light-content" />

      <LinearGradient
        colors={[theme.colors.primaryDark, theme.colors.primary]}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={{ fontSize: 24, color: '#FFFFFF' }}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerDecor} />
        <Text style={{ fontSize: 56, textAlign: 'center' }}>🔐</Text>
      </LinearGradient>

      <View style={[styles.body, { backgroundColor: theme.colors.background }]}>
        <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.xl, color: theme.colors.text, marginBottom: 8 }}>
          Recuperar contraseña
        </Text>

        {!sent ? (
          <>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, marginBottom: 28, lineHeight: 22 }}>
              Te enviaremos un correo con instrucciones para restablecer tu contraseña.
            </Text>

            <Input
              label="Correo electrónico"
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
              placeholder="tu@correo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="email-outline"
              error={error}
            />

            <Button
              title="Enviar instrucciones"
              onPress={handleReset}
              loading={loading}
              style={{ marginTop: 8 }}
            />
          </>
        ) : (
          <View style={[styles.successBox, { backgroundColor: theme.colors.successBg, borderRadius: theme.borderRadius.lg }]}>
            <Text style={{ fontSize: 40, textAlign: 'center', marginBottom: 12 }}>📬</Text>
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.md, color: theme.colors.success, textAlign: 'center', marginBottom: 8 }}>
              ¡Correo enviado!
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: 'center' }}>
              Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
            </Text>
          </View>
        )}

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backToLogin}>
          <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.base, color: theme.colors.primary }}>
            ← Volver al inicio de sesión
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: height * 0.25,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    paddingBottom: 16,
  },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 20,
    padding: 8,
  },
  headerDecor: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -50,
  },
  body: {
    flex: 1,
    padding: 24,
    paddingTop: 32,
  },
  successBox: {
    padding: 24,
    marginTop: 16,
  },
  backToLogin: {
    marginTop: 32,
    alignSelf: 'center',
  },
});
