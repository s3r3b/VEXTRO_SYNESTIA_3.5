import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { RadialMenu } from './RadialMenu';

export const ScribeBar = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const width = useSharedValue(300);

  const expandBar = () => {
    width.value = withSpring(400, { damping: 15 });
  };

  const rStyle = useAnimatedStyle(() => {
    return {
      width: width.value,
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value }
      ]
    };
  });

  // STEP 1: Glassmorphism Scribe Bar
  return (
    <Animated.View style={[styles.container, rStyle]}>
      <View style={styles.glassEffect}>
        {/* STEP 5: High-fidelity tool icons (Mocked as text for now) */}
        <Text style={styles.icon}>Pen</Text>
        <Text style={styles.icon}>Lasso</Text>
        <RadialMenu />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 300,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)', // Translucency
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 5,
  },
  glassEffect: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 30,
    overflow: 'hidden',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  icon: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
