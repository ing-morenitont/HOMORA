import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import { ReputationLevel } from '../../types';

interface ReputationBadgeProps {
  level: ReputationLevel;
  points: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  style?: ViewStyle;
}

const labels = {
  green: { es: 'Excelente', icon: '🟢' },
  yellow: { es: 'En alerta', icon: '🟡' },
  red: { es: 'Sancionado', icon: '🔴' },
};

export const ReputationBadge: React.FC<ReputationBadgeProps> = ({
  level,
  points,
  size = 'md',
  showLabel = true,
  style,
}) => {
  const theme = useTheme();

  const dotSize = size === 'sm' ? 10 : size === 'md' ? 14 : 18;
  const dotColors = {
    green: theme.colors.trafficGreen,
    yellow: theme.colors.trafficYellow,
    red: theme.colors.trafficRed,
  };
  const bgColors = {
    green: theme.colors.trafficGreenBg,
    yellow: theme.colors.trafficYellowBg,
    red: theme.colors.trafficRedBg,
  };

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: bgColors[level],
          borderRadius: theme.borderRadius.full,
          paddingHorizontal: size === 'sm' ? 8 : 12,
          paddingVertical: size === 'sm' ? 4 : 6,
          gap: 6,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <View
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: dotSize / 2,
          backgroundColor: dotColors[level],
        }}
      />
      {showLabel && (
        <Text
          style={{
            fontFamily: theme.fontFamily.semiBold,
            fontSize: size === 'sm' ? theme.fontSize.xs : theme.fontSize.sm,
            color: dotColors[level],
          }}
        >
          {labels[level].es}
        </Text>
      )}
      <Text
        style={{
          fontFamily: theme.fontFamily.bold,
          fontSize: size === 'sm' ? theme.fontSize.xs : theme.fontSize.sm,
          color: theme.colors.text,
        }}
      >
        {points} pts
      </Text>
    </View>
  );
};
