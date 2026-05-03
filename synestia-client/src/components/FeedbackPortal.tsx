import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export const FeedbackPortal = ({ aiContext }: { aiContext: string }) => {
  const [feedback, setFeedback] = useState('');

  const reportHallucination = () => {
    // STEP 2: Feedback Portal
    console.log(`Reporting AI hallucination. Context: ${aiContext}, User Note: ${feedback}`);
    // Send to Refinement dataset endpoint
  };

  return (
    <View style={{ padding: 20, backgroundColor: '#222' }}>
      <Text style={{ color: 'white' }}>Report AI Hallucination</Text>
      <TextInput 
        style={{ backgroundColor: 'white', marginVertical: 10 }} 
        value={feedback} 
        onChangeText={setFeedback} 
        placeholder="What went wrong?"
      />
      <Button title="Submit to Refinement Dataset" onPress={reportHallucination} />
    </View>
  );
};
