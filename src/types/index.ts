// ============================================
// TIPOS GLOBALES DE HOMORA
// ============================================

// --- Usuario ---
export interface User {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  avatarBase: string; // ID del avatar base
  avatarItems: string[]; // IDs de items de avatar desbloqueados equipados
  unlockedAvatarItems: string[]; // IDs de todos los items desbloqueados
  unlockedStickers: string[];
  unlockedFurniture: string[];
  hoCoins: number;
  totalPoints: number;
  createdAt: Date;
  updatedAt: Date;
}

// --- Grupo ---
export type GroupType =
  | 'general'
  | 'chores'
  | 'pets'
  | 'shopping'
  | 'rules'
  | 'custom';

export interface GroupMember {
  uid: string;
  displayName: string;
  photoURL?: string;
  role: 'admin' | 'member';
  points: number;
  reputation: ReputationLevel;
  joinedAt: Date;
}

export type ReputationLevel = 'green' | 'yellow' | 'red';

export interface Group {
  id: string;
  name: string;
  description?: string;
  type: GroupType;
  imageURL?: string;
  adminUid: string;
  members: GroupMember[];
  inviteCode: string;
  homeState: HomeState;
  createdAt: Date;
  updatedAt: Date;
}

// --- Hogar dinámico ---
export interface HomeFurnitureItem {
  itemId: string;
  x: number;
  y: number;
  scale: number;
  zIndex: number;
}

export interface HomeState {
  background: string; // ID del background
  furniture: HomeFurnitureItem[];
}

// --- Tarea ---
export type TaskFrequency = 'daily' | 'weekly' | 'monthly' | 'once';

export interface TaskPenalty {
  points: number;
  description?: string;
}

export interface Task {
  id: string;
  groupId: string;
  title: string;
  description?: string;
  assignedTo: string[]; // UIDs
  frequency: TaskFrequency;
  scheduleTime?: string; // HH:mm
  daysOfWeek?: number[]; // 0=Dom ... 6=Sab
  pointsReward: number;
  penalty: TaskPenalty;
  createdBy: string;
  createdAt: Date;
  active: boolean;
}

export interface TaskCompletion {
  taskId: string;
  groupId: string;
  uid: string;
  date: string; // YYYY-MM-DD
  completedAt: Date;
  streak: number;
}

// --- Sanción ---
export interface Sanction {
  id: string;
  groupId: string;
  targetUid: string;
  createdBy: string;
  condition: string;
  consequence: string;
  penaltyCoins?: number;
  active: boolean;
  createdAt: Date;
}

// --- Chat ---
export type MessageType = 'text' | 'audio' | 'image' | 'video' | 'sticker';

export interface ChatMessage {
  id: string;
  groupId: string;
  senderId: string;
  senderName: string;
  senderPhotoURL?: string;
  type: MessageType;
  content: string; // texto, URL, o ID de sticker
  duration?: number; // para audio
  reactions?: Record<string, string[]>; // emoji -> [UIDs]
  editedAt?: Date;
  deleted?: boolean;
  createdAt: Date;
}

// --- Tienda ---
export type StoreItemType = 'avatar' | 'sticker' | 'furniture' | 'coin_pack';

export interface StoreItem {
  id: string;
  type: StoreItemType;
  name: string;
  nameEn: string;
  description?: string;
  assetUrl: string;
  price: number; // HoCoins (0 si es IAP puro)
  priceIAP?: string; // SKU de IAP
  isPremium: boolean;
  isNew: boolean;
  category?: string;
}

// --- Navegación ---
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Groups: undefined;
  Tasks: { groupId?: string };
  Chat: { groupId: string };
  Profile: undefined;
};

export type GroupStackParamList = {
  GroupsList: undefined;
  GroupDetail: { groupId: string };
  CreateGroup: undefined;
  GroupSettings: { groupId: string };
  JoinGroup: undefined;
};

export type StoreStackParamList = {
  StoreHome: undefined;
  StoreCategory: { category: StoreItemType };
  StoreItemDetail: { item: StoreItem };
};

// --- Notificaciones ---
export type NotificationType =
  | 'task_reminder'
  | 'task_overdue'
  | 'reputation_alert'
  | 'weekly_champion'
  | 'chat_message'
  | 'sanction';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, string>;
  createdAt: Date;
  read: boolean;
}
