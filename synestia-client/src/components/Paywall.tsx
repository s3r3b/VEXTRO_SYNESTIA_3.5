import React from 'react';
import { View, Text, Button } from 'react-native';

export const Paywall = () => {
  return (
    <View style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'gold', fontSize: 24 }}>Unlock Quantum Solver</Text>
      <Text style={{ color: 'white' }}>Upgrade to Ultra to process 2 million tokens.</Text>
      <Button title="Subscribe Now" onPress={() => console.log('Purchase triggered')} />
    </View>
  );
};
