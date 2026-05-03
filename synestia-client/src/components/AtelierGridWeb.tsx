import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const AtelierGridWeb = () => {
  return (
    <View style={styles.grid}>
      <Text style={styles.text}>Responsive Atelier Grid for Ultrawide Monitors</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  text: { color: 'white' }
});
