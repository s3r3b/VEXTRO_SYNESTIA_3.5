import React, { useState } from 'react';
import { View, Switch, Text, TextInput } from 'react-native';
import { SecurityModule } from '../modules/Security';

export const Calibrator = () => {
  // STEP 2: Pressure Curve Interpolation
  const [pressureCurve, setPressureCurve] = useState(1.0);
  
  // STEP 3: Aggressive Palm Rejection (Stylus Only)
  const [stylusOnly, setStylusOnly] = useState(true);

  // STEP 4: BYOK UI
  const [geminiKey, setGeminiKey] = useState('');

  // STEP 5: Global Theme Engine (Light/Dark/Sepia)
  const [theme, setTheme] = useState<'Light' | 'Dark' | 'Sepia'>('Sepia');

  return (
    <View style={{ padding: 20 }}>
      <Text>Calibrator & Sensory Engine</Text>
      
      {/* Pressure Curve */}
      <Text>Pressure Curve Factor: {pressureCurve}</Text>
      <View style={{ height: 10, backgroundColor: '#444', width: '100%', marginVertical: 10 }} />

      {/* Palm Rejection */}
      <Text>Stylus Only (Aggressive Palm Rejection)</Text>
      <Switch value={stylusOnly} onValueChange={setStylusOnly} />

      {/* BYOK */}
      <Text>Gemini API Key (MMKV)</Text>
      <TextInput 
        secureTextEntry
        value={geminiKey}
        onChangeText={(text) => {
          setGeminiKey(text);
          SecurityModule.saveApiKey('gemini', text);
        }}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      {/* Theme */}
      <Text>Active Theme: {theme}</Text>
    </View>
  );
};
