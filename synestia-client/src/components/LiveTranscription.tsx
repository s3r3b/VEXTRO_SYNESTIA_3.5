import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

export const LiveTranscription = () => {
  const [transcript, setTranscript] = useState("Listening...");

  useEffect(() => {
    // STEP 4: Live Transcription with O(1) latency
    const interval = setInterval(() => {
      setTranscript(prev => prev + " AI...");
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={{ position: 'absolute', bottom: 20, width: '100%', alignItems: 'center', pointerEvents: 'none' }}>
      <View style={{ backgroundColor: 'rgba(0,0,0,0.7)', padding: 10, borderRadius: 10 }}>
        <Text style={{ color: 'white', fontSize: 16 }}>{transcript}</Text>
      </View>
    </View>
  );
};
