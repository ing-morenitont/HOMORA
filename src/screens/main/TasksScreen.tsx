import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StatusBar, StyleSheet, Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';

const { width } = Dimensions.get('window');

const FILTER_OPTIONS = ['Todas', 'Mis tareas', 'Pendientes', 'Completadas'];

const DEMO_TASKS = [
  { id: '1', title: 'Lavar los platos', icon: '🍽️', done: false, assignee: 'Tú', freq: 'Diaria', points: 10, overdue: false },
  { id: '2', title: 'Pasear al perro', icon: '🐕', done: false, assignee: 'Tú', freq: 'Diaria', points: 15, overdue: true },
  { id: '3', title: 'Comprar mercado', icon: '🛒', done: true, assignee: 'María', freq: 'Semanal', points: 25, overdue: false },
  { id: '4', title: 'Barrer la sala', icon: '🧹', done: false, assignee: 'Tú', freq: 'Diaria', points: 10, overdue: false },
  { id: '5', title: 'Sacar la basura', icon: '🗑️', done: true, assignee: 'Eduardo', freq: 'Diaria', points: 8, overdue: false },
  { id: '6', title: 'Limpiar el baño', icon: '🚿', done: false, assignee: 'Tú', freq: 'Semanal', points: 20, overdue: false },
];

export default function TasksScreen({ navigation }: any) {
  const theme = useTheme();
  const [filter, setFilter] = useState('Todas');

  const filteredTasks = DEMO_TASKS.filter((t) => {
    if (filter === 'Mis tareas') return t.assignee === 'Tú';
    if (filter === 'Pendientes') return !t.done;
    if (filter === 'Completadas') return t.done;
    return true;
  });

  const pendingCount = DEMO_TASKS.filter((t) => !t.done && t.assignee === 'Tú').length;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primaryDark, theme.colors.primary]}
        style={styles.header}
      >
        <View style={styles.headerDecor} />
        <View style={styles.headerRow}>
          <View>
            <Text style={{ fontFamily: theme.fontFamily.extraBold, fontSize: theme.fontSize['2xl'], color: '#FFFFFF' }}>
              Mis tareas
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
              {pendingCount} pendientes hoy
            </Text>
          </View>
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <Icon name="plus" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.sm, color: 'rgba(255,255,255,0.8)' }}>
              Progreso del día
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.sm, color: '#FFFFFF' }}>
              2/6 tareas
            </Text>
          </View>
          <View style={[styles.progressBar, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <LinearGradient
              colors={['#4ADE80', '#22C55E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${(2 / 6) * 100}%` }]}
            />
          </View>
        </View>
      </LinearGradient>

      {/* Filtros */}
      <View style={{ backgroundColor: theme.colors.background, paddingTop: 16 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        >
          {FILTER_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt}
              onPress={() => setFilter(opt)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: filter === opt ? theme.colors.primary : theme.colors.backgroundSecondary,
                  borderColor: filter === opt ? theme.colors.primary : theme.colors.border,
                },
              ]}
            >
              <Text style={{
                fontFamily: theme.fontFamily.semiBold,
                fontSize: theme.fontSize.sm,
                color: filter === opt ? '#FFFFFF' : theme.colors.textSecondary,
              }}>
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Lista de tareas */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 10, paddingBottom: 40 }}
      >
        {filteredTasks.map((task) => (
          <TouchableOpacity
            key={task.id}
            style={[
              styles.taskCard,
              {
                backgroundColor: task.done
                  ? theme.colors.successBg
                  : task.overdue
                  ? theme.colors.errorBg
                  : theme.colors.card,
                borderColor: task.done
                  ? theme.colors.success
                  : task.overdue
                  ? theme.colors.error
                  : theme.colors.border,
                ...theme.shadow.sm,
              },
            ]}
          >
            {/* Check */}
            <TouchableOpacity
              style={[
                styles.checkBtn,
                {
                  backgroundColor: task.done ? theme.colors.success : theme.colors.backgroundSecondary,
                  borderColor: task.done ? theme.colors.success : theme.colors.border,
                },
              ]}
            >
              {task.done && <Icon name="check" size={14} color="#FFFFFF" />}
            </TouchableOpacity>

            <Text style={{ fontSize: 28, marginHorizontal: 10 }}>{task.icon}</Text>

            <View style={{ flex: 1 }}>
              <Text style={{
                fontFamily: theme.fontFamily.semiBold,
                fontSize: theme.fontSize.base,
                color: task.overdue ? theme.colors.error : task.done ? theme.colors.success : theme.colors.text,
                textDecorationLine: task.done ? 'line-through' : 'none',
              }}>
                {task.title}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 8 }}>
                <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: theme.fontSize.xs, color: theme.colors.textTertiary }}>
                  👤 {task.assignee}
                </Text>
                <View style={[styles.freqBadge, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text style={{ fontFamily: theme.fontFamily.medium, fontSize: 10, color: theme.colors.primary }}>
                    {task.freq}
                  </Text>
                </View>
                {task.overdue && (
                  <View style={[styles.freqBadge, { backgroundColor: theme.colors.errorBg }]}>
                    <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: 10, color: theme.colors.error }}>
                      ¡Vencida!
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.sm, color: theme.colors.primary }}>
              +{task.points}pts
            </Text>
          </TouchableOpacity>
        ))}

        {filteredTasks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 56 }}>🎉</Text>
            <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.lg, color: theme.colors.text, marginTop: 12 }}>
              ¡Todo al día!
            </Text>
            <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.base, color: theme.colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
              No hay tareas en esta categoría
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
  headerDecor: {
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
    marginBottom: 20,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  progressContainer: {
    marginTop: 4,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
  },
  checkBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  freqBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
  },
});
