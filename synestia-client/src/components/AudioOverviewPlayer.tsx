import React from 'react';
import { View, Text, Button } from 'react-native';

export const AudioOverviewPlayer = () => {
  return (
    <View style={{ padding: 15, backgroundColor: '#1a1a1a', borderRadius: 10 }}>
      <Text style={{ color: 'white' }}>Audio Overview: Quantum Mechanics</Text>
      <View style={{ height: 50, backgroundColor: '#333', marginVertical: 10 }}><Text style={{color:'grey'}}>Waveform</Text></View>
      <Button title="Play Podcast" onPress={() => console.log('Playing background audio...')} />
    </View>
  );
};
