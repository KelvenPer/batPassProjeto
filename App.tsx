import React from 'react';
import Home from './src/screens/Home/Home';
import { View } from 'react-native';
import { StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={style.container}>
      <Home/>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  }
})