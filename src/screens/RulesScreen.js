import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider';

const { width, height } = Dimensions.get('window');

const RulesScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound();

  const stepsData = ['1', '2']

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1); 
    } else {
      navigation.navigate('Home'); 
    }
  };

  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.back} onPress={() =>  {
              navigation.goBack();
              isSoundOn && playClickSound()
              }
            }>
            <Image source={require('../../assets/header/back.png')} />
          </TouchableOpacity>
          <View style={{paddingHorizontal: 20,}}></View>
        </View>
      <SafeAreaView style={styles.container}>
         <View style={styles.wrapperText}>
          {step === 0 ?
          <>
            <Image source={require('../../assets/rules/title.png')} />
            <Image source={require('../../assets/rules/chicken1.png')} />
            <Image source={require('../../assets/rules/text1.png')} />
          </>
          :
          <>
            <Image source={require('../../assets/rules/text2.png')} />
            {height >= 650 &&
              <Image source={require('../../assets/rules/chicken2.png')} />
            }
          </>
          }
        </View>
        
      </SafeAreaView>
        <View style={styles.buttonWrapper}>
          {step > 0 ?
           <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleBack();
            isSoundOn && playClickSound()
           }}>
            <Image source={require('../../assets/rules/back.png')} />
          </TouchableOpacity>
          :
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleBack();
            isSoundOn && playClickSound()
           }}>
            
          </TouchableOpacity>
          }
          {step === 1 ?
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleNext();
            isSoundOn && playClickSound()
           }}>
            <Image source={require('../../assets/rules/okey.png')} />
          </TouchableOpacity>
          :
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleNext();
            isSoundOn && playClickSound()
           }}>
            <Image source={require('../../assets/rules/next.png')} />
          </TouchableOpacity>
          }
        </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
    
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    //  backgroundColor: 'rgba(95, 95, 95, 0.46)',
  },
  header: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 40,
  },
  title: {
    fontSize: 30,
    color: '#fff',
 },
  stepTitle: {
    color: '#FFFF04',
    fontSize: 28,
    textAlign: 'center',
  },
  wrapperText: {
    alignItems: 'center',
    gap: 20,
    marginHorizontal: 20,
    // marginBottom: 100,
    paddingHorizontal: 20,
    // paddingTop: 100,
    paddingBottom: 140,
  },
  stepText: {
    color: '#fff',
    fontSize: 24,
    textAlign: 'center',
  },
  target: {

  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    zIndex: 999,
    marginTop: 'auto',
    marginBottom: 60,
    paddingHorizontal: 20
  },
});

export default RulesScreen;