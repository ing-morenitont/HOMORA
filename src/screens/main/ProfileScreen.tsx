import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { ReputationBadge } from '../../components/common/ReputationBadge';

const { width } = Dimensions.get('window');

export default function ProfileScreen({ navigation }: any) {
  const theme = useTheme();
  const { user, logout } = useAuthStore();

  const stats = [
    { label: 'Puntos totales', value: '1,240', icon: '⭐' },
    { label: 'Tareas hechas', value: '87', icon: '✅' },
    { label: 'Racha máxima', value: '14 días', icon: '🔥' },
    { label: 'Grupos', value: '3', icon: '🏠' },
  ];

  const badges = [
    { icon: '🏆', label: 'Campeón' },
    { icon: '⚡', label: 'Rápido' },
    { icon: '💪', label: 'Constante' },
    { icon: '🌟', label: 'Estrella' },
  ];

  const menuItems = [
    { icon: 'account-edit-outline', label: 'Editar perfil', onPress: () => {} },
    { icon: 'store-outline', label: 'Tienda', onPress: () => {} },
    { icon: 'trophy-outline', label: 'Logros', onPress: () => {} },
    { icon: 'history', label: 'Historial de tareas', onPress: () => {} },
    { icon: 'cog-outline', label: 'Configuración', onPress: () => {} },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <LinearGradient
          colors={[theme.colors.primaryDark, theme.colors.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerDecor} />

          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={[styles.avatar, { backgroundColor: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.5)' }]}>
              <Text style={{ fontSize: 56 }}>👤</Text>
            </View>
            <TouchableOpacity style={[styles.editAvatarBtn, { backgroundColor: theme.colors.secondary }]}>
              <Icon name="pencil" size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: '#FFFFFF', marginTop: 12 }}>
            {user?.displayName ?? 'Usuario'}
          </Text>
          <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
            {user?.email}
          </Text>

          <ReputationBadge
            level="green"
            points={user?.totalPoints ?? 0}
            size="md"
            style={{ marginTop: 12, alignSelf: 'center' }}
          />
        </LinearGradient>

        {/* Stats Grid */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View
                key={index}
                style={[styles.statCard, {
                  backgroundColor: theme.colors.card,
                  borderColor: theme.colors.border,
                  ...theme.shadow.sm,
                }]}
              >
                <Text style={{ fontSize: 28, marginBottom: 6 }}>{stat.icon}</Text>
                <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.lg, color: theme.colors.text }}>
                  {stat.value}
                </Text>
                <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, textAlign: 'center' }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* HoCoins */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <LinearGradient
            colors={theme.isDark ? ['#201A08', '#2E2410'] : ['#FFFBEB', '#FEF9EC']}
            style={[styles.coinsCard, { borderRadius: theme.borderRadius.xl, borderColor: '#FCD34D' }]}
          >
            <Icon name="bitcoin" size={32} color={theme.colors.coinsColor} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.sm, color: theme.colors.textSecondary }}>
                Mis HoCoins
              </Text>
              <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize.xl, color: theme.colors.coinsColor }}>
                {user?.hoCoins ?? 0} 🪙
              </Text>
            </View>
            <TouchableOpacity style={[styles.buyCoinsBtn, { backgroundColor: theme.colors.coinsColor }]}>
              <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.xs, color: '#FFFFFF' }}>
                Conseguir más
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Badges */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.lg, color: theme.colors.text, marginBottom: 14 }}>
            Logros 🏅
          </Text>
          <View style={styles.badgesRow}>
            {badges.map((badge, index) => (
              <View
                key={index}
                style={[styles.badgeItem, { backgroundColor: theme.colors.backgroundTertiary, borderColor: theme.colors.border }]}
              >
                <Text style={{ fontSize: 28 }}>{badge.icon}</Text>
                <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: theme.colors.textSecondary, marginTop: 4 }}>
                  {badge.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <View style={[styles.menuCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            {menuItems.map((item, index) => (
              <React.Fragment key={index}>
                <TouchableOpacity
                  onPress={item.onPress}
                  style={styles.menuItem}
                >
                  <View style={[styles.menuIconBox, { backgroundColor: theme.colors.primaryContainer }]}>
                    <Icon name={item.icon} size={20} color={theme.colors.primary} />
                  </View>
                  <Text style={{ flex: 1, fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.base, color: theme.colors.text, marginLeft: 12 }}>
                    {item.label}
                  </Text>
                  <Icon name="chevron-right" size={20} color={theme.colors.textTertiary} />
                </TouchableOpacity>
                {index < menuItems.length - 1 && (
                  <View style={[styles.menuDivider, { backgroundColor: theme.colors.divider }]} />
                )}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Logout */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <TouchableOpacity
            onPress={() => logout()}
            style={[styles.logoutBtn, { backgroundColor: theme.colors.errorBg, borderColor: theme.colors.error }]}
          >
            <Icon name="logout" size={20} color={theme.colors.error} />
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.base, color: theme.colors.error, marginLeft: 10 }}>
              Cerrar sesión
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    alignItems: 'center',
    overflow: 'hidden',
  },
  headerDecor: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -60,
    right: -50,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: (width - 40 - 12) / 2,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  coinsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  buyCoinsBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badgeItem: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  menuCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuDivider: {
    height: 1,
    marginHorizontal: 16,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
});
