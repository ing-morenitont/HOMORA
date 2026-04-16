import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Placeholder — se implementará en Fase 2
export default function CreateGroupScreen({ navigation }: any) {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ fontSize: 64 }}>🏠</Text>
      <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: theme.colors.text, marginTop: 16 }}>
        Crear grupo
      </Text>
      <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
        Esta pantalla se implementará en la Fase 2 con formulario completo y configuración de grupo.
      </Text>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 24 }}>
        <Text style={{ fontFamily: theme.fontFamily.semiBold, color: theme.colors.primary }}>← Volver</Text>
      </TouchableOpacity>
    </View>
  );
}
