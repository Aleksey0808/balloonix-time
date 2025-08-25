import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const PreparationScreen = ({ navigation, route }) => {
  const { coins } = useGame();
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound(); 
  const { time } = route.params

  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withTiming(-20, { duration: 500, easing: Easing.inOut(Easing.ease) }), // Движение вверх на 20 пикселей
      -1, // Бесконечное повторение
      true // Чередование (вверх и вниз)
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.settings} onPress={() =>  {
            navigation.goBack()
            isSoundOn && playClickSound()
            }
          }>
          <Image source={require('../../assets/header/back.png')} />
        </TouchableOpacity>
        <View style={styles.coins}>
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{coins}</Text>
          <Image source={require('../../assets/header/coinsSmall.png')} />
        </View>
        <View style={styles.timeWrapper} >
          <Text style={[styles.coin, { fontFamily: fonts.regular }]}>{time}</Text>
          <Image source={require('../../assets/header/time.png')} />
        </View>
      </View> 
      <ScrollView 
            showsVerticalScrollIndicator={false}
            style={{flex: 1, marginTop: -100}}>
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <Image style={styles.title} source={require('../../assets/preparation/title.png')} />
          <Animated.Image
            style={[styles.ballImage, animatedStyle]}
            source={require('../../assets/preparation/chickenBall.png')}
          />
        </View>
          <TouchableOpacity
          style={styles.startButton}
              onPress={() => {
                navigation.navigate('Game', {time: time});
                isSoundOn && playClickSound()
              }}
            >
              <Image source={require('../../assets/preparation/go.png')} />
          </TouchableOpacity>
      </SafeAreaView>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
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
    zIndex: 999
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
    marginLeft: -60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    alignItems: 'center',
    marginTop: 80,
  },
  title: {
    marginBottom: 20,
  },
  ballImage: {
    marginVertical: 40,
  },
  startButton: {
    // marginTop: 'auto',
    marginBottom: 100,
  },
});

export default PreparationScreen;