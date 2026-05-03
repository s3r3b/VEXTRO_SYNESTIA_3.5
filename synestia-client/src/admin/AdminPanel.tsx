import React from 'react';
import { View, Text, Button } from 'react-native';

export const AdminPanel = () => {
  return (
    <View style={{ padding: 20, backgroundColor: '#000' }}>
      <Text style={{ color: '#0f0', fontSize: 24 }}>Command Center</Text>
      <Text style={{ color: 'white' }}>Node Load: 45% | S3: 12GB/50GB</Text>
      <Text style={{ color: 'orange' }}>Avg FPS: 119 | Lag: 4ms</Text>
      <Button title="ENGAGE KILL SWITCH" color="red" onPress={() => console.log('Cutting Gemini API access!')} />
    </View>
  );
};
