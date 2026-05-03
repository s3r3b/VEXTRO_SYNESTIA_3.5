import React from 'react';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { View } from 'react-native';

export const PresenceLayer = ({ collaborators }: { collaborators: any[] }) => {
  // STEP 2: Zero-impact Presence Indicators mapping to X/Y
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
      {collaborators.map(c => (
        <Animated.View key={c.id} style={{
          position: 'absolute', 
          width: 10, height: 10, 
          borderRadius: 5, 
          backgroundColor: c.color,
          transform: [{ translateX: c.x }, { translateY: c.y }]
        }} />
      ))}
    </View>
  );
};
