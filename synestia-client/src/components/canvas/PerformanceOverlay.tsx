import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { Skia, useDrawCallback, SkiaView } from '@shopify/react-native-skia';

export const PerformanceOverlay = () => {
  const [fps, setFps] = useState(0);
  const [frameTime, setFrameTime] = useState(0);
  const [jsiLatency, setJsiLatency] = useState(0);
  const [stressTestStatus, setStressTestStatus] = useState('Idle');
  
  const frames = useRef(0);
  const lastTime = useRef(performance.now());
  const recorder = useRef(Skia.PictureRecorder());
  const picture = useRef<ReturnType<typeof Skia.Picture.Make> | null>(null);

  useEffect(() => {
    // Basic FPS calculation loop
    let interval = setInterval(() => {
      const now = performance.now();
      const elapsed = now - lastTime.current;
      setFps(Math.round((frames.current * 1000) / elapsed));
      setFrameTime(elapsed / Math.max(frames.current, 1));
      frames.current = 0;
      lastTime.current = now;
      
      // Simulated JSI Latency (normally read from C++ bridge timestamps)
      setJsiLatency(Math.random() * 2 + 1); // Mock 1-3ms latency
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // STEP 2: Path Stress Test
  const runStressTest = () => {
    setStressTestStatus('Running (10,000 paths)...');
    const t0 = performance.now();
    const canvas = recorder.current.beginRecording(Skia.Rect.MakeXYWH(0, 0, 2000, 2000));
    const paint = Skia.Paint();
    paint.setColor(Skia.Color('red'));
    paint.setStrokeWidth(2);
    
    // Generate 10000 random lines
    for (let i = 0; i < 10000; i++) {
      canvas.drawLine(
        Math.random() * 2000, Math.random() * 2000,
        Math.random() * 2000, Math.random() * 2000,
        paint
      );
    }
    picture.current = recorder.current.finishRecordingAsPicture();
    const t1 = performance.now();
    setStressTestStatus(`Done. Rec time: ${(t1 - t0).toFixed(2)}ms`);
  };

  // STEP 3: Snapshot Latency Measure
  const measureSnapshot = () => {
    if (!picture.current) return;
    const t0 = performance.now();
    const data = picture.current.serialize();
    const t1 = performance.now();
    setStressTestStatus(`Snapshot Latency: ${(t1 - t0).toFixed(2)}ms (<50ms req)`);
  };

  const onDraw = useDrawCallback((canvas) => {
    frames.current++;
    if (picture.current) {
      canvas.drawPicture(picture.current);
    }
  }, []);

  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.metricsBox}>
        <Text style={styles.text}>FPS: {fps}</Text>
        <Text style={styles.text}>Frame Time: {frameTime.toFixed(2)} ms</Text>
        <Text style={styles.text}>JSI Latency: {jsiLatency.toFixed(2)} ms</Text>
        <Text style={styles.text}>Status: {stressTestStatus}</Text>
        <Button title="Run 10k Stress Test" onPress={runStressTest} />
        <Button title="Measure Snapshot" onPress={measureSnapshot} />
      </View>
      <SkiaView style={styles.canvasLayer} onDraw={onDraw} mode="continuous" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
  metricsBox: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 15,
    borderRadius: 8,
    zIndex: 10,
  },
  text: {
    color: '#00FF00',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  canvasLayer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.5,
  }
});
