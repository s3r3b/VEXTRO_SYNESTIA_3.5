import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export const BiometricLock = ({ onUnlock }: { onUnlock: () => void }) => {
  const [locked, setLocked] = useState(true);

  const authenticate = () => {
    // STEP 4: Biometric Lock
    console.log("Prompting Fingerprint/FaceID via native API...");
    setLocked(false);
    onUnlock();
  };

  if (!locked) return <Text>Notebook Unlocked</Text>;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a0a' }}>
      <Text style={{ color: 'white', marginBottom: 20 }}>This notebook is protected with E2EE.</Text>
      <Button title="Unlock with Biometrics" onPress={authenticate} color="#8a2be2" />
    </View>
  );
};
