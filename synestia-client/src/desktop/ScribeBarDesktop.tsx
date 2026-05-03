import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export const ScribeBarDesktop = () => {
  // STEP 2: Adapted for mouse and Galaxy Book S-Pen
  const handleMouseClick = () => console.log("Mouse/Pen click registered");
  
  return (
    <View style={{ position: 'absolute', bottom: 20, flexDirection: 'row', backgroundColor: '#333' }}>
      <TouchableOpacity onPress={handleMouseClick}>
        <Text style={{ color: 'white' }}>Desktop Pen Tool</Text>
      </TouchableOpacity>
    </View>
  );
};
