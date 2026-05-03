import React from 'react';
import { View, Text } from 'react-native';

export const ScribeBarEdge = ({ aiMode }: { aiMode: 'EDGE' | 'CLOUD' }) => {
  const color = aiMode === 'EDGE' ? 'green' : 'blue';
  return (
    <View style={{ backgroundColor: '#222', padding: 10 }}>
      <Text style={{ color }}>AI Status: {aiMode} (Indicator)</Text>
    </View>
  );
};
