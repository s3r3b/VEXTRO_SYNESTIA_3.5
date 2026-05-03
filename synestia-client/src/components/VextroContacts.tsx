import React from 'react';
import { View, Text, Button } from 'react-native';

export const VextroContacts = () => {
  return (
    <View style={{ padding: 10, backgroundColor: '#0a0a0a' }}>
      <Text style={{ color: '#0f0' }}>VEXTRO Encrypted Contacts</Text>
      <Button title="Invite to Session" onPress={() => console.log('WebRTC Inviting...')} />
    </View>
  );
};
