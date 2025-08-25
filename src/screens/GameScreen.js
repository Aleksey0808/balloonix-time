import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  AppState,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const imageHeight = height * 2;

const GameScreen = ({ navigation, route }) => {
  const { coins, addCoins } = useGame();
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();
  const { time } = route.params; // time в формате "mm:ss"
  const timerRef = useRef(null);

  // Преобразование mm:ss в секунды
  const parseTimeToSeconds = (timeString) => {
    const [minutes, seconds] = timeString.split(':').map(Number);
    return minutes * 60 + seconds;
  };

  const [remainingTime, setRemainingTime] = useState(parseTimeToSeconds(time));

  // Форматирование секунд в mm:ss
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Анимация фона
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withTiming(-imageHeight, { duration: 10000 }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  // Таймер и обработка событий
  useEffect(() => {
  timerRef.current = setInterval(() => {
    setRemainingTime((prev) => {
      if (prev <= 0) {
        clearInterval(timerRef.current);
        addCoins(25);
        navigation.navigate('Win', { type: 'win' });
        return 0;
      }
      return prev - 1;
    });
  }, 1000);

  const unsubscribe = navigation.addListener('beforeRemove', () => {
    clearInterval(timerRef.current);
    navigation.navigate('Win', { type: 'losee' });
  });

  const subscription = AppState.addEventListener('change', (nextAppState) => {
    if (nextAppState === 'background' || nextAppState === 'inactive') {
      clearInterval(timerRef.current);
      navigation.navigate('Win', { type: 'losee' });
    }
  });

  return () => {
    clearInterval(timerRef.current);
    unsubscribe();
    subscription.remove();
  };
}, [navigation]);

  return (
    <View style={styles.backgroundContainer}>
      <Animated.Image
        source={require('../../assets/game/backgroundLong.png')}
        style={[styles.backgroundImg, animatedStyle]}
      />
      <Animated.Image
        source={require('../../assets/game/backgroundLong.png')}
        style={[styles.backgroundImg, animatedStyle, { top: imageHeight }]}
      />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.settings}
          onPress={() => {
            navigation.goBack()
            isSoundOn && playClickSound()
          }}
        >
          <Image source={require('../../assets/header/back.png')} />
        </TouchableOpacity>
        <View style={styles.coins}>
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{coins}</Text>
          <Image source={require('../../assets/header/coins.png')} />
        </View>
        <View style={styles.timeWrapper}>
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{formatTime(remainingTime)}</Text>
          <Image source={require('../../assets/header/time.png')} />
        </View>
      </View>
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <Image style={styles.ballImage} source={require('../../assets/game/chickenBall.png')} />
        </View>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => {
            isSoundOn && playClickSound()
            if (timerRef.current) {
              clearInterval(timerRef.current);
            }
            navigation.navigate('Win', { time: time, type: 'losee' });
          }}
        >
          <Image source={require('../../assets/game/stop.png')} />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  backgroundImg: {
    position: 'absolute',
    width: width,
    height: imageHeight,
    resizeMode: 'stretch',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 40,
    position: 'absolute',
    zIndex: 1,
  },
  coins: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coin: {
    position: 'absolute',
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 4,
    marginLeft: 20,
    zIndex: 999,
  },
  timeWrapper: {
    marginLeft: -70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    alignItems: 'center',
    marginTop: 80,
  },
  ballImage: {
    marginVertical: 40,
  },
  startButton: {
    marginBottom: 100,
  },
});

export default GameScreen;