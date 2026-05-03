import React from 'react';
import { View, Text, FlatList } from 'react-native';

export const FormulaLibrary = () => {
  const savedFormulas = [
    { id: '1', name: 'Schrodinger Equation', latex: 'i\\hbar \\frac{\\partial}{\\partial t} \\Psi = \\hat{H} \\Psi' }
  ];

  return (
    <View style={{ width: 200, backgroundColor: '#f0f0f0', padding: 10 }}>
      <Text>Formula Library (Drag to Canvas)</Text>
      <FlatList 
        data={savedFormulas}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={{ marginVertical: 5, padding: 5, backgroundColor: '#ddd' }}>
            <Text>{item.name}</Text>
            <Text>{item.latex}</Text>
          </View>
        )}
      />
    </View>
  );
};
