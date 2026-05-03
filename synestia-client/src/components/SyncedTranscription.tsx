import React from 'react';
import { View, Text } from 'react-native';

export const SyncedTranscription = ({ currentTime }: { currentTime: number }) => {
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ color: 'yellow' }}>Host A: Welcome to this notebook overview! (Highlighted)</Text>
      <Text style={{ color: 'white' }}>Host B: Let’s dive into the quantum mechanics notes.</Text>
    </View>
  );
};
