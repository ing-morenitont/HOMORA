export const palette = {
  // Violeta principal
  violet50: '#F5F0FF',
  violet100: '#EDE5FF',
  violet200: '#D4BAFF',
  violet300: '#B68FFF',
  violet400: '#9D6FFF',
  violet500: '#7C4DFF',
  violet600: '#6A3DE8',
  violet700: '#5430C0',
  violet800: '#3D2399',
  violet900: '#291575',

  // Coral cálido
  coral50: '#FFF3F0',
  coral100: '#FFE4DC',
  coral200: '#FFC4B3',
  coral300: '#FF9F87',
  coral400: '#FF7A5C',
  coral500: '#FF5733',
  coral600: '#E04020',
  coral700: '#C03010',
  coral800: '#9A2208',
  coral900: '#761604',

  // Dorado/Amarillo (semáforo, puntos)
  gold50: '#FFFBEB',
  gold100: '#FEF3C7',
  gold300: '#FCD34D',
  gold400: '#FBBF24',
  gold500: '#F59E0B',

  // Verde (semáforo verde)
  green50: '#F0FDF4',
  green100: '#DCFCE7',
  green400: '#4ADE80',
  green500: '#22C55E',
  green600: '#16A34A',

  // Rojo (semáforo rojo)
  red50: '#FFF1F2',
  red100: '#FFE4E6',
  red400: '#F87171',
  red500: '#EF4444',
  red600: '#DC2626',

  // Neutros
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',

  // Oscuros para dark mode
  dark900: '#0D0B1A',
  dark800: '#16122E',
  dark700: '#1E1840',
  dark600: '#271F52',
  dark500: '#332866',
  dark400: '#3D3080',
};

export type ThemeColors = {
  // Fondos
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  card: string;
  cardElevated: string;

  // Textos
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;

  // Primario / Acento
  primary: string;
  primaryLight: string;
  primaryDark: string;
  primaryContainer: string;
  onPrimary: string;

  // Secundario / Coral
  secondary: string;
  secondaryLight: string;
  secondaryContainer: string;
  onSecondary: string;

  // Semáforo
  trafficGreen: string;
  trafficYellow: string;
  trafficRed: string;
  trafficGreenBg: string;
  trafficYellowBg: string;
  trafficRedBg: string;

  // Bordes y separadores
  border: string;
  borderLight: string;
  divider: string;

  // Estados
  success: string;
  successBg: string;
  error: string;
  errorBg: string;
  warning: string;
  warningBg: string;

  // Chat
  chatBubbleOwn: string;
  chatBubbleOther: string;
  chatBubbleOwnText: string;
  chatBubbleOtherText: string;

  // Overlay
  overlay: string;
  overlayLight: string;

  // Gamificación
  pointsColor: string;
  pointsBg: string;
  coinsColor: string;
};

export const lightColors: ThemeColors = {
  background: palette.white,
  backgroundSecondary: palette.gray50,
  backgroundTertiary: palette.violet50,
  card: palette.white,
  cardElevated: palette.white,

  text: palette.gray900,
  textSecondary: palette.gray600,
  textTertiary: palette.gray400,
  textInverse: palette.white,

  primary: palette.violet500,
  primaryLight: palette.violet300,
  primaryDark: palette.violet700,
  primaryContainer: palette.violet100,
  onPrimary: palette.white,

  secondary: palette.coral500,
  secondaryLight: palette.coral300,
  secondaryContainer: palette.coral50,
  onSecondary: palette.white,

  trafficGreen: palette.green600,
  trafficYellow: palette.gold500,
  trafficRed: palette.red500,
  trafficGreenBg: palette.green100,
  trafficYellowBg: palette.gold100,
  trafficRedBg: palette.red100,

  border: palette.gray200,
  borderLight: palette.gray100,
  divider: palette.gray100,

  success: palette.green600,
  successBg: palette.green100,
  error: palette.red600,
  errorBg: palette.red100,
  warning: palette.gold500,
  warningBg: palette.gold100,

  chatBubbleOwn: palette.violet500,
  chatBubbleOther: palette.gray100,
  chatBubbleOwnText: palette.white,
  chatBubbleOtherText: palette.gray900,

  overlay: 'rgba(0,0,0,0.5)',
  overlayLight: 'rgba(0,0,0,0.2)',

  pointsColor: palette.violet600,
  pointsBg: palette.violet100,
  coinsColor: palette.gold500,
};

export const darkColors: ThemeColors = {
  background: palette.dark900,
  backgroundSecondary: palette.dark800,
  backgroundTertiary: palette.dark700,
  card: palette.dark800,
  cardElevated: palette.dark700,

  text: palette.gray50,
  textSecondary: palette.gray300,
  textTertiary: palette.gray500,
  textInverse: palette.gray900,

  primary: palette.violet400,
  primaryLight: palette.violet300,
  primaryDark: palette.violet600,
  primaryContainer: palette.dark600,
  onPrimary: palette.white,

  secondary: palette.coral300,
  secondaryLight: palette.coral200,
  secondaryContainer: '#2A1A17',
  onSecondary: palette.white,

  trafficGreen: palette.green400,
  trafficYellow: palette.gold300,
  trafficRed: palette.red400,
  trafficGreenBg: '#0D2818',
  trafficYellowBg: '#201A08',
  trafficRedBg: '#2A1010',

  border: palette.dark500,
  borderLight: palette.dark600,
  divider: palette.dark600,

  success: palette.green400,
  successBg: '#0D2818',
  error: palette.red400,
  errorBg: '#2A1010',
  warning: palette.gold300,
  warningBg: '#201A08',

  chatBubbleOwn: palette.violet600,
  chatBubbleOther: palette.dark600,
  chatBubbleOwnText: palette.white,
  chatBubbleOtherText: palette.gray100,

  overlay: 'rgba(0,0,0,0.7)',
  overlayLight: 'rgba(0,0,0,0.4)',

  pointsColor: palette.violet300,
  pointsBg: palette.dark600,
  coinsColor: palette.gold300,
};
