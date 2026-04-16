import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../theme';

const { width } = Dimensions.get('window');

const DEMO_MESSAGES = [
  { id: '1', senderId: '2', senderName: 'María', senderEmoji: '👩', type: 'text', content: '¡Buenos días! ¿Quién lavó los platos hoy?', createdAt: new Date(Date.now() - 3600000 * 2), reactions: {} },
  { id: '2', senderId: '1', senderName: 'Tú', senderEmoji: '👤', type: 'text', content: 'Yo los lavé hace un rato 😊', createdAt: new Date(Date.now() - 3600000), reactions: { '❤️': ['2'] } },
  { id: '3', senderId: '3', senderName: 'Eduardo', senderEmoji: '👦', type: 'text', content: 'Genial! Yo voy a sacar al perro en un momento', createdAt: new Date(Date.now() - 1800000), reactions: {} },
  { id: '4', senderId: '4', senderName: 'Alexander', senderEmoji: '👴', type: 'text', content: '👍', createdAt: new Date(Date.now() - 900000), reactions: {} },
  { id: '5', senderId: '2', senderName: 'María', senderEmoji: '👩', type: 'text', content: 'Recuerden que el sábado toca barrer TODA la casa 🧹', createdAt: new Date(Date.now() - 300000), reactions: { '😅': ['1', '3'] } },
];

const MY_UID = '1';

export default function ChatScreen({ navigation, route }: any) {
  const theme = useTheme();
  const [text, setText] = useState('');
  const [messages, setMessages] = useState(DEMO_MESSAGES);
  const flatListRef = useRef<FlatList>(null);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  };

  const sendMessage = () => {
    if (!text.trim()) return;
    const newMsg = {
      id: String(Date.now()),
      senderId: MY_UID,
      senderName: 'Tú',
      senderEmoji: '👤',
      type: 'text',
      content: text.trim(),
      createdAt: new Date(),
      reactions: {},
    };
    setMessages((prev) => [...prev, newMsg]);
    setText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item }: { item: typeof DEMO_MESSAGES[0] }) => {
    const isOwn = item.senderId === MY_UID;

    return (
      <View style={[styles.messageRow, isOwn && styles.messageRowOwn]}>
        {!isOwn && (
          <View style={[styles.avatar, { backgroundColor: theme.colors.primaryContainer }]}>
            <Text style={{ fontSize: 20 }}>{item.senderEmoji}</Text>
          </View>
        )}

        <View style={{ maxWidth: width * 0.72 }}>
          {!isOwn && (
            <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: theme.fontSize.xs, color: theme.colors.primary, marginBottom: 4, marginLeft: 4 }}>
              {item.senderName}
            </Text>
          )}

          <View
            style={[
              styles.bubble,
              {
                backgroundColor: isOwn ? theme.colors.chatBubbleOwn : theme.colors.chatBubbleOther,
                borderBottomRightRadius: isOwn ? 4 : theme.borderRadius.xl,
                borderBottomLeftRadius: isOwn ? theme.borderRadius.xl : 4,
              },
            ]}
          >
            <Text style={{
              fontFamily: theme.fontFamily.regular,
              fontSize: theme.fontSize.base,
              color: isOwn ? theme.colors.chatBubbleOwnText : theme.colors.chatBubbleOtherText,
              lineHeight: 22,
            }}>
              {item.content}
            </Text>
            <Text style={{
              fontFamily: theme.fontFamily.regular,
              fontSize: theme.fontSize.xs,
              color: isOwn ? 'rgba(255,255,255,0.6)' : theme.colors.textTertiary,
              textAlign: 'right',
              marginTop: 4,
            }}>
              {formatTime(item.createdAt)}
            </Text>
          </View>

          {/* Reactions */}
          {Object.keys(item.reactions).length > 0 && (
            <View style={[styles.reactionsRow, isOwn && { justifyContent: 'flex-end' }]}>
              {Object.entries(item.reactions).map(([emoji, uids]) => (
                <View key={emoji} style={[styles.reactionChip, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                  <Text style={{ fontSize: 12 }}>{emoji}</Text>
                  <Text style={{ fontFamily: theme.fontFamily.semiBold, fontSize: 10, color: theme.colors.textSecondary, marginLeft: 2 }}>
                    {(uids as string[]).length}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {isOwn && (
          <View style={[styles.avatar, { backgroundColor: theme.colors.primaryContainer }]}>
            <Text style={{ fontSize: 20 }}>{item.senderEmoji}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primaryDark, theme.colors.primary]}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-left" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontFamily: theme.fontFamily.bold, fontSize: theme.fontSize.md, color: '#FFFFFF' }}>
            🏠 Casa Principal
          </Text>
          <Text style={{ fontFamily: theme.fontFamily.regular, fontSize: theme.fontSize.xs, color: 'rgba(255,255,255,0.7)' }}>
            4 miembros activos
          </Text>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <Icon name="magnify" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction}>
          <Icon name="dots-vertical" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 8 }}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {/* Input area */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.inputArea, { backgroundColor: theme.colors.card, borderTopColor: theme.colors.border }]}>
          {/* Sticker / attachment btns */}
          <TouchableOpacity style={styles.inputAction}>
            <Icon name="sticker-emoji" size={22} color={theme.colors.textTertiary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inputAction}>
            <Icon name="attachment" size={22} color={theme.colors.textTertiary} />
          </TouchableOpacity>

          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Escribe un mensaje..."
            placeholderTextColor={theme.colors.textTertiary}
            multiline
            style={[
              styles.textInput,
              {
                color: theme.colors.text,
                backgroundColor: theme.colors.backgroundSecondary,
                fontFamily: theme.fontFamily.regular,
                fontSize: theme.fontSize.base,
              },
            ]}
          />

          {text.trim() ? (
            <TouchableOpacity
              onPress={sendMessage}
              style={[styles.sendBtn, { backgroundColor: theme.colors.primary }]}
            >
              <Icon name="send" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.sendBtn, { backgroundColor: theme.colors.primary }]}
            >
              <Icon name="microphone" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 52,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginBottom: 4,
  },
  messageRowOwn: {
    flexDirection: 'row-reverse',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
  },
  reactionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 4,
    marginLeft: 4,
  },
  reactionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    borderTopWidth: 1,
    gap: 4,
  },
  inputAction: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    maxHeight: 120,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    paddingTop: 10,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
