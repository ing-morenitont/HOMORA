import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { ReputationBadge } from '../../components/common/ReputationBadge';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const theme = useTheme();
  const { user } = useAuthStore();

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '¡Buenos días';
    if (hour < 18) return '¡Buenas tardes';
    return '¡Buenas noches';
  };

  // Demo data
  const todayTasks = [
    { id: '1', title: 'Lavar los platos', done: true, points: 10, icon: '🍽️' },
    { id: '2', title: 'Pasear al perro', done: false, points: 15, icon: '🐕' },
    { id: '3', title: 'Barrer la sala', done: false, points: 10, icon: '🧹' },
    { id: '4', title: 'Sacar la basura', done: false, points: 8, icon: '🗑️' },
  ];

  const weeklyChamp = { name: 'María García', points: 245, avatar: '👩', level: 'green' as const };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* Header con gradiente */}
        <LinearGradient
          colors={[theme.colors.primaryDark, theme.colors.primary, '#9D6FFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerDecor1} />
          <View style={styles.headerDecor2} />

          <View style={styles.headerContent}>
            <View>
              <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: 'rgba(255,255,255,0.75)' }}>
                {greeting()},
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize['2xl'], color: '#FFFFFF', letterSpacing: -0.5 }}>
                {user?.displayName?.split(' ')[0] ?? 'Usuario'} 👋
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => {}}
              style={styles.notifBtn}
            >
              <Icon name="bell-outline" size={24} color="#FFFFFF" />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: '#FFFFFF' }}>
                {user?.totalPoints ?? 0}
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: 'rgba(255,255,255,0.7)' }}>
                Puntos
              </Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: '#FFFFFF' }}>
                {user?.hoCoins ?? 0}
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: 'rgba(255,255,255,0.7)' }}>
                HoCoins 🪙
              </Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: '#FFFFFF' }}>
                3 🔥
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: 'rgba(255,255,255,0.7)' }}>
                Racha
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Familiar de la semana */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <LinearGradient
            colors={theme.isDark ? ['#201A08', '#2E2410'] : ['#FFFBEB', '#FEF3C7']}
            style={[styles.champCard, { borderRadius: theme.borderRadius.xl }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: theme.colors.coinsColor, letterSpacing: 1 }}>
                FAMILIAR DE LA SEMANA
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.lg, color: theme.colors.text, marginTop: 4 }}>
                🏆 {weeklyChamp.name}
              </Text>
              <ReputationBadge
                level={weeklyChamp.level}
                points={weeklyChamp.points}
                size="sm"
                style={{ marginTop: 8 }}
              />
            </View>
            <View style={styles.champAvatar}>
              <Text style={{ fontSize: 40 }}>{weeklyChamp.avatar}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Reputación */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <View style={[styles.reputationCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border, ...theme.shadow.sm }]}>
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.md, color: theme.colors.text, marginBottom: 16 }}>
              Mi reputación
            </Text>
            <View style={styles.trafficLight}>
              {(['green', 'yellow', 'red'] as const).map((level) => (
                <View key={level} style={styles.trafficItem}>
                  <View style={[
                    styles.trafficDot,
                    {
                      backgroundColor: level === 'green' ? theme.colors.trafficGreen : level === 'yellow' ? theme.colors.trafficYellow : theme.colors.trafficRed,
                      opacity: 'green' === level ? 1 : 0.25,
                      transform: [{ scale: 'green' === level ? 1.15 : 1 }],
                    },
                  ]} />
                  <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, marginTop: 4 }}>
                    {level === 'green' ? 'Bien' : level === 'yellow' ? 'Alerta' : 'Mal'}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Tareas de hoy */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <View style={styles.sectionHeader}>
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.lg, color: theme.colors.text }}>
              Tareas de hoy
            </Text>
            <TouchableOpacity>
              <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.sm, color: theme.colors.primary }}>
                Ver todas →
              </Text>
            </TouchableOpacity>
          </View>

          {todayTasks.map((task) => (
            <TouchableOpacity
              key={task.id}
              style={[
                styles.taskCard,
                {
                  backgroundColor: task.done ? theme.colors.successBg : theme.colors.card,
                  borderColor: task.done ? theme.colors.success : theme.colors.border,
                  ...theme.shadow.sm,
                },
              ]}
            >
              <View style={[
                styles.taskCheck,
                {
                  backgroundColor: task.done ? theme.colors.success : theme.colors.backgroundSecondary,
                  borderColor: task.done ? theme.colors.success : theme.colors.border,
                },
              ]}>
                {task.done && (
                  <Icon name="check" size={14} color="#FFFFFF" />
                )}
              </View>

              <Text style={{ fontSize: 24, marginHorizontal: 12 }}>{task.icon}</Text>

              <View style={{ flex: 1 }}>
                <Text style={{
                  fontFamily: theme.fontFamily.semiBold,
                  fontSize: theme.fontSize.base,
                  color: task.done ? theme.colors.success : theme.colors.text,
                  textDecorationLine: task.done ? 'line-through' : 'none',
                }}>
                  {task.title}
                </Text>
                <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: theme.colors.textTertiary }}>
                  +{task.points} puntos
                </Text>
              </View>

              {!task.done && (
                <View style={[styles.taskCompleteBtn, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Icon name="check-circle-outline" size={20} color={theme.colors.primary} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Banner tienda */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <TouchableOpacity>
            <LinearGradient
              colors={[theme.colors.secondary, '#FF9F87']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.storeBanner, { borderRadius: theme.borderRadius.xl }]}
            >
              <View>
                <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.lg, color: '#FFFFFF' }}>
                  🛒 Visita la tienda
                </Text>
                <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
                  Personaliza tu avatar y hogar
                </Text>
              </View>
              <Text style={{ fontSize: 48 }}>🏡</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 20,
    overflow: 'hidden',
  },
  headerDecor1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -60,
    right: -40,
  },
  headerDecor2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -30,
    left: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF5733',
    borderWidth: 1.5,
    borderColor: '#7C4DFF',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
  },
  champCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  champAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reputationCard: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
  },
  trafficLight: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  trafficItem: {
    alignItems: 'center',
  },
  trafficDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  taskCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskCompleteBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
});
