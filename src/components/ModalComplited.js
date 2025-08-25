import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text, ImageBackground } from 'react-native';
import { useFont } from '../context/FontContext';

const ModalComplited = ({ navigation, visible, onClose, restart, hit, coins, type }) => {
  const fonts = useFont();

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        {/* <View style={styles.modalView}> */}
          {type ?
            <Image style={styles.bgType} source={require('../../assets/modal/win.png')} />
            :
            <Image style={styles.bgType} source={require('../../assets/modal/losse.png')} />
          }
          <View style={{marginVertical: 40,}}>
            <View style={styles.wrapper}>
              <Text style={[styles.text, { fontFamily: fonts?.regular }]}>{coins}</Text>
              <Image source={require('../../assets/header/coins.png')} />
            </View>
            <View style={styles.wrapper}>
              <Text style={[styles.text, { fontFamily: fonts?.regular }]}>{hit}/5</Text>
              <Image source={require('../../assets/header/target.png')} />
            </View>
          </View>
          <View style={styles.wrapperButton}>
            <TouchableOpacity onPress={() => {
              restart();
              onClose();
            }}>
              {type ?
                <Image source={require('../../assets/modal/restart.png')} />
                :
                <Image source={require('../../assets/modal/again.png')} />
              }
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              navigation.navigate('Home');
              // onClose();
            }}>
              <Image source={require('../../assets/modal/exit.png')} />
            </TouchableOpacity>
          </View>
        </View>
      {/* </View> */}
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(42, 41, 41, 0.85)',
  },
  // modalView: {
  //   paddingHorizontal: 10,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  wrapperButton: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    // marginTop: 20,
  },
  wrapper: { 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  text: {
    position: 'absolute',
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    marginLeft: 20,
    zIndex: 999,
  },
  bgType: {
    position: 'absolute',
    top: 0
  }
});

export default ModalComplited;