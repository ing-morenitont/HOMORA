import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';

const DEMO_GROUPS = [
  { id: '1', name: 'Casa Principal', type: 'Quehaceres', emoji: '🏠', members: 4, pendingTasks: 3, adminEmoji: '👨', color: ['#5430C0', '#7C4DFF'] as [string, string] },
  { id: '2', name: 'Responsabilidades con los perros', type: 'Mascotas', emoji: '🐕', members: 3, pendingTasks: 1, adminEmoji: '👩', color: ['#C03010', '#FF5733'] as [string, string] },
  { id: '3', name: 'Compras del mes', type: 'Mercado', emoji: '🛒', members: 2, pendingTasks: 5, adminEmoji: '👦', color: ['#065F46', '#22C55E'] as [string, string] },
];

export default function GroupsListScreen({ navigation }: any) {
  const theme = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primaryDark, theme.colors.primary]}
        style={styles.header}
      >
        <View style={styles.decor} />
        <View style={styles.headerRow}>
          <View>
            <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize['2xl'], color: '#FFFFFF' }}>
              Mis grupos
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
              {DEMO_GROUPS.length} grupos activos
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('JoinGroup')}
              style={[styles.headerBtn, { backgroundColor: 'rgba(255,255,255,0.15)' }]}
            >
              <Icon name="account-group-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('CreateGroup')}
              style={[styles.headerBtn, { backgroundColor: 'rgba(255,255,255,0.25)' }]}
            >
              <Icon name="plus" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Chips de acceso rápido */}
      <View style={[styles.quickActions, { backgroundColor: theme.colors.background }]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('CreateGroup')}
          style={[styles.actionChip, { backgroundColor: theme.colors.primaryContainer, borderColor: theme.colors.primary }]}
        >
          <Icon name="plus-circle-outline" size={18} color={theme.colors.primary} />
          <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.sm, color: theme.colors.primary }}>
            Crear grupo
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('JoinGroup')}
          style={[styles.actionChip, { backgroundColor: theme.colors.secondaryContainer, borderColor: theme.colors.secondary }]}
        >
          <Icon name="link-variant" size={18} color={theme.colors.secondary} />
          <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.sm, color: theme.colors.secondary }}>
            Unirse con código
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de grupos */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}
      >
        {DEMO_GROUPS.map((group) => (
          <TouchableOpacity
            key={group.id}
            onPress={() => navigation.navigate('GroupDetail', { groupId: group.id })}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={group.color}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.groupCard}
            >
              <View style={styles.groupDecor} />

              <View style={styles.groupCardContent}>
                <View style={styles.groupEmoji}>
                  <Text style={{ fontSize: 32 }}>{group.emoji}</Text>
                </View>

                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.lg, color: '#FFFFFF' }}>
                    {group.name}
                  </Text>
                  <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
                    {group.type}
                  </Text>

                  <View style={{ flexDirection: 'row', marginTop: 12, gap: 12 }}>
                    <View style={styles.groupStat}>
                      <Icon name="account-group" size={14} color="rgba(255,255,255,0.8)" />
                      <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: 'rgba(255,255,255,0.8)', marginLeft: 4 }}>
                        {group.members} miembros
                      </Text>
                    </View>
                    <View style={styles.groupStat}>
                      <Icon name="checkbox-marked-circle-outline" size={14} color="rgba(255,255,255,0.8)" />
                      <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: 'rgba(255,255,255,0.8)', marginLeft: 4 }}>
                        {group.pendingTasks} pendientes
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Actions */}
              <View style={styles.groupActions}>
                <TouchableOpacity style={styles.groupActionBtn} onPress={() => {}}>
                  <Icon name="chat-outline" size={18} color="rgba(255,255,255,0.8)" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.groupActionBtn} onPress={() => {}}>
                  <Icon name="chevron-right" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        {DEMO_GROUPS.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 64, textAlign: 'center' }}>🏠</Text>
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.xl, color: theme.colors.text, textAlign: 'center', marginTop: 16 }}>
              Aún no tienes grupos
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
              Crea un grupo o únete a uno con un código
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  decor: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -50,
    right: -30,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    paddingTop: 16,
  },
  actionChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  groupCard: {
    borderRadius: 20,
    padding: 16,
    overflow: 'hidden',
  },
  groupDecor: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -40,
    right: -30,
  },
  groupCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  groupEmoji: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupStat: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  groupActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 8,
  },
  groupActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 40,
  },
});
