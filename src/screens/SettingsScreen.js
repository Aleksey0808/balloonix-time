import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  Switch,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider'; 
import { useGame } from '../context/GameContext';

const SettingsScreen = ({ navigation }) => {
const { coins } = useGame();
const { isMusicOn, setIsMusicOn, isSoundOn, setIsSoundOn, playClickSound } = useSound(); 

const toggleMusic = () => {
  setIsMusicOn(prev => !prev);
  isSoundOn && playClickSound()
};

const toggleSound = () => {
  setIsSoundOn(!isSoundOn)
  isSoundOn && playClickSound();
};

const handlePolicy = () => {
  Linking.openURL('https://fundscapeo.xyz/balloonixchickenrise-policy');
  isSoundOn && playClickSound()
};

const handleTerms = () => {
  Linking.openURL('https://yieldesta.click/balloonixtime-terms');
  isSoundOn && playClickSound()
};

  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.settings} onPress={() =>  {
              navigation.goBack()
              }
            }>
            <Image source={require('../../assets/header/back.png')} />
          </TouchableOpacity>
          <View style={{padding: 20}}></View>
        </View> 
        <SafeAreaView style={styles.container}>
          
            <View style={styles.wrapperSound}>
            <View style={styles.wrapperMusic}>
              <Image style={styles.text} source={require('../../assets/settings/music.png')} />
              <View style={styles.wrapper}>
              <TouchableOpacity style={styles.button} onPress={() => toggleMusic()}>
                {isMusicOn ?
                  <Image style={styles.check} source={require('../../assets/settings/on.png')} />
                :
                  <Image style={styles.check} source={require('../../assets/settings/off.png')} />
                }
              </TouchableOpacity>
              </View>
              </View>
              <View style={styles.wrapperMusic}>
                <Image style={styles.text} source={require('../../assets/settings/sound.png')} />
                <View style={styles.wrapper}>
                  <TouchableOpacity style={styles.button} onPress={() => toggleSound()}>
                    {isSoundOn ?
                      <Image style={styles.check} source={require('../../assets/settings/on.png')} />
                    :
                      <Image style={styles.check} source={require('../../assets/settings/off.png')} />
                    }
                  </TouchableOpacity>
                </View>
              </View>
              </View>
          <View style={styles.wrapperPolicy}>
            <TouchableOpacity style={styles.link} onPress={handlePolicy}>
              <Image source={require('../../assets/settings/policy.png')} />
            </TouchableOpacity>
            {/* <TouchableOpacity style={styles.link} onPress={handleTerms}>
              <Image source={require('../../assets/settings/terms.png')} />
            </TouchableOpacity> */}
          </View>
        </SafeAreaView>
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
    // justifyContent: 'center',
  },
  header: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 40,
  },
   wrapperPolicy: {
    marginTop: 60,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    gap: 10,
  },
  wrapperSound: {
    marginTop: 80,
  },
  link: {
    // backgroundColor: '#B320E8',
    // borderRadius: 12,
    // padding: 10,
  },
  wrapperMusic: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 60,
    gap: 40,
    // padding: 4,
  },
  text: {
    marginVertical: 20,

  },
  check: {
    height: 50,
    width: 50,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    // marginBottom: 20,
  },
});

export default SettingsScreen;