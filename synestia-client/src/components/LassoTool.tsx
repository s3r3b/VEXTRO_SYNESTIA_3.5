import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export const LassoTool = ({ selection }: { selection: string }) => {
  const [conversion, setConversion] = useState<string | null>(null);

  const convertUnits = () => {
    console.log("AI Unit Conversion triggered via Lasso...");
    setConversion("Converted Output (e.g. Joules to eV)");
  };

  return (
    <View style={{ position: 'absolute', zIndex: 10 }}>
      {selection && (
        <View style={{ backgroundColor: '#333', padding: 5, borderRadius: 5 }}>
          <Text style={{ color: 'white' }}>Lasso Selected: {selection}</Text>
          <Button title="Convert Units" onPress={convertUnits} />
          {conversion && <Text style={{ color: 'yellow' }}>{conversion}</Text>}
        </View>
      )}
    </View>
  );
};
