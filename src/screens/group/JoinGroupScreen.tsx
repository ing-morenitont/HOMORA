import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';

export default function JoinGroupScreen({ navigation }: any) {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ fontSize: 64 }}>🔗</Text>
      <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: theme.colors.text, marginTop: 16 }}>
        Unirse a grupo
      </Text>
      <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
        Ingresa el código de invitación para unirte a un grupo existente.
      </Text>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 24 }}>
        <Text style={{ fontFamily: theme.fontFamily.semiBold, color: theme.colors.primary }}>← Volver</Text>
      </TouchableOpacity>
    </View>
  );
}
