import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';
import { ReputationBadge } from '../../components/common/ReputationBadge';

const DEMO_MEMBERS = [
  { uid: '1', name: 'Tú', emoji: '👤', role: 'admin', points: 185, reputation: 'green' as const, tasksToday: 3, tasksDone: 2 },
  { uid: '2', name: 'María', emoji: '👩', role: 'member', points: 245, reputation: 'green' as const, tasksToday: 2, tasksDone: 2 },
  { uid: '3', name: 'Eduardo', emoji: '👦', role: 'member', points: 95, reputation: 'yellow' as const, tasksToday: 3, tasksDone: 1 },
  { uid: '4', name: 'Alexander', emoji: '👴', role: 'member', points: 30, reputation: 'red' as const, tasksToday: 2, tasksDone: 0 },
];

export default function GroupDetailScreen({ navigation, route }: any) {
  const theme = useTheme();
  const { groupId } = route.params ?? {};

  const group = {
    name: 'Casa Principal',
    type: 'Quehaceres',
    emoji: '🏠',
    color: [theme.colors.primaryDark, theme.colors.primary] as [string, string],
  };

  const champion = DEMO_MEMBERS.reduce((prev, curr) => (curr.points > prev.points ? curr : prev));

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <LinearGradient
          colors={group.color}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerDecor} />
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Icon name="arrow-left" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('GroupSettings', { groupId })} style={styles.settingsBtn}>
            <Icon name="cog-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.groupHeader}>
            <View style={styles.groupEmoji}>
              <Text style={{ fontSize: 44 }}>{group.emoji}</Text>
            </View>
            <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize['2xl'], color: '#FFFFFF', marginTop: 12 }}>
              {group.name}
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>
              {group.type} • 4 miembros
            </Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={[styles.quickBtn, { backgroundColor: 'rgba(255,255,255,0.2)' }]}
              onPress={() => {}}
            >
              <Icon name="chat-outline" size={20} color="#FFFFFF" />
              <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: '#FFFFFF', marginTop: 4 }}>
                Chat
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickBtn, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Icon name="home-outline" size={20} color="#FFFFFF" />
              <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: '#FFFFFF', marginTop: 4 }}>
                Hogar
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickBtn, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Icon name="plus-circle-outline" size={20} color="#FFFFFF" />
              <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: '#FFFFFF', marginTop: 4 }}>
                Nueva tarea
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickBtn, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Icon name="account-plus-outline" size={20} color="#FFFFFF" />
              <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: '#FFFFFF', marginTop: 4 }}>
                Invitar
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Champion card */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <LinearGradient
            colors={theme.isDark ? ['#201A08', '#2E2410'] : ['#FFFBEB', '#FEF3C7']}
            style={[styles.champCard, { borderColor: '#FCD34D' }]}
          >
            <Text style={{ fontSize: 32 }}>🏆</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.xs, color: theme.colors.textSecondary }}>
                FAMILIAR DE LA SEMANA
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.lg, color: theme.colors.text }}>
                {champion.emoji} {champion.name}
              </Text>
            </View>
            <ReputationBadge level={champion.reputation} points={champion.points} size="sm" />
          </LinearGradient>
        </View>

        {/* Miembros */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.lg, color: theme.colors.text, marginBottom: 14 }}>
            Miembros
          </Text>

          {DEMO_MEMBERS.map((member) => (
            <View
              key={member.uid}
              style={[styles.memberCard, {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                ...theme.shadow.sm,
              }]}
            >
              <View style={[styles.memberAvatar, { backgroundColor: theme.colors.primaryContainer }]}>
                <Text style={{ fontSize: 28 }}>{member.emoji}</Text>
              </View>

              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.base, color: theme.colors.text }}>
                    {member.name}
                  </Text>
                  {member.role === 'admin' && (
                    <View style={[styles.adminBadge, { backgroundColor: theme.colors.primaryContainer }]}>
                      <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: 10, color: theme.colors.primary }}>ADMIN</Text>
                    </View>
                  )}
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
                  <ReputationBadge level={member.reputation} points={member.points} size="sm" />
                  <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: theme.colors.textSecondary }}>
                    {member.tasksDone}/{member.tasksToday} tareas hoy
                  </Text>
                </View>
              </View>

              {/* Progreso */}
              <View style={styles.memberProgress}>
                <View
                  style={[
                    styles.progressCircle,
                    {
                      borderColor: member.reputation === 'green'
                        ? theme.colors.trafficGreen
                        : member.reputation === 'yellow'
                        ? theme.colors.trafficYellow
                        : theme.colors.trafficRed,
                    },
                  ]}
                >
                  <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.xs, color: theme.colors.text }}>
                    {Math.round((member.tasksDone / Math.max(member.tasksToday, 1)) * 100)}%
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Sanciones activas */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.lg, color: theme.colors.text, marginBottom: 14 }}>
            Sanciones activas ⚠️
          </Text>

          <View style={[styles.sanctionCard, { backgroundColor: theme.colors.errorBg, borderColor: theme.colors.error }]}>
            <Icon name="alert-circle-outline" size={24} color={theme.colors.error} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.sm, color: theme.colors.error }}>
                Alexander — No cumplió 10 tareas esta semana
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, marginTop: 4 }}>
                💸 Debe pagar $2.000 a cada integrante
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 56,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  headerDecor: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -50,
    right: -50,
  },
  backBtn: {
    position: 'absolute',
    top: 52,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  settingsBtn: {
    position: 'absolute',
    top: 52,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  groupHeader: {
    alignItems: 'center',
    paddingTop: 8,
  },
  groupEmoji: {
    width: 84,
    height: 84,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  quickBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  champCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  memberAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  memberProgress: {
    marginLeft: 8,
  },
  progressCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sanctionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
});
