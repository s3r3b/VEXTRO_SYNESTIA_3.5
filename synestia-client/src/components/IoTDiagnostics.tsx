import React from 'react';
import { View, Text } from 'react-native';

export const IoTDiagnostics = () => {
  return (
    <View style={{ padding: 5, backgroundColor: '#333' }}>
      <Text style={{ color: 'cyan' }}>IoT Latency: 12ms</Text>
      <Text style={{ color: 'orange' }}>Packet Loss: 0.1%</Text>
    </View>
  );
};
