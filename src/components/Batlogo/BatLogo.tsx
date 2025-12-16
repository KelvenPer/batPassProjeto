import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './BatLogoStyle';
import { batlogo } from "../../../assets/BatLogo.png"

export function Batlogo() {
  return (
    <View>
      <Text style={styles.title}>
        Bat Pass Generator
      </Text>
      <Image 
        source={batlogo} 
        style={{ resizeMode: 'containe', height: 180}}/>
    </View>
  );
}