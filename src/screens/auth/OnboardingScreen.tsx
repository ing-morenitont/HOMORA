import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../theme';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    emoji: '🏠',
    title: 'Organiza tu hogar',
    description:
      'Crea grupos con tu familia y asigna responsabilidades a cada miembro del hogar de forma sencilla.',
    colors: ['#5430C0', '#7C4DFF', '#9D6FFF'],
  },
  {
    id: '2',
    emoji: '⭐',
    title: 'Gana puntos y recompensas',
    description:
      'Completa tareas, sube tu reputación y gana HoCoins para personalizar tu hogar virtual.',
    colors: ['#FF5733', '#FF7A5C', '#FF9F87'],
  },
  {
    id: '3',
    emoji: '💬',
    title: 'Chat y convivencia',
    description:
      'Coordínate con tu familia en el chat grupal con stickers, audios, fotos y videos.',
    colors: ['#1E1840', '#3D2399', '#7C4DFF'],
  },
];

interface OnboardingScreenProps {
  navigation: any;
}

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const renderSlide = ({ item }: { item: typeof slides[0] }) => (
    <View style={{ width }}>
      <LinearGradient
        colors={item.colors as [string, string, ...string[]]}
        style={styles.slide}
      >
        {/* Decoraciones */}
        <View style={styles.decorTopRight} />
        <View style={styles.decorBottomLeft} />

        <View style={styles.slideContent}>
          {/* Emoji gigante */}
          <View style={styles.emojiContainer}>
            <Text style={styles.emoji}>{item.emoji}</Text>
          </View>

          <Text style={[styles.slideTitle, { fontFamily: theme.fontFamily.extraBold, color: '#FFFFFF' }]}>
            {item.title}
          </Text>

          <Text style={[styles.slideDesc, { fontFamily: theme.fontFamily.regular, color: 'rgba(255,255,255,0.8)' }]}>
            {item.description}
          </Text>
        </View>
      </LinearGradient>
    </View>
  );

  const currentSlide = slides[currentIndex];

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        keyExtractor={(item) => item.id}
        scrollEnabled={true}
      />

      {/* Controls overlay */}
      <View style={styles.controls}>
        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  width: index === currentIndex ? 24 : 8,
                  backgroundColor:
                    index === currentIndex
                      ? '#FFFFFF'
                      : 'rgba(255,255,255,0.4)',
                },
              ]}
            />
          ))}
        </View>

        {/* Botones */}
        <View style={styles.buttonRow}>
          <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
            <Text style={{ fontFamily: theme.fontFamily.semiBold, color: 'rgba(255,255,255,0.7)', fontSize: theme.fontSize.base }}>
              Omitir
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
            <LinearGradient
              colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.15)']}
              style={styles.nextBtnGradient}
            >
              <Text style={{ fontFamily: theme.fontFamily.bold, color: '#FFFFFF', fontSize: theme.fontSize.base }}>
                {currentIndex === slides.length - 1 ? '¡Empezar! 🚀' : 'Siguiente →'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0B1A',
  },
  slide: {
    flex: 1,
    height,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  decorTopRight: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -60,
  },
  decorBottomLeft: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -50,
    left: -40,
  },
  slideContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 160,
  },
  emojiContainer: {
    width: 130,
    height: 130,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 64,
  },
  slideTitle: {
    fontSize: 30,
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  slideDesc: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 26,
  },
  controls: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 32,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skipBtn: {
    padding: 8,
  },
  nextBtn: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  nextBtnGradient: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
});
