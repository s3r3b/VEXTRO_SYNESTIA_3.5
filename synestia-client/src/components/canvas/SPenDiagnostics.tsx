import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Skia, SkiaView, useDrawCallback, PaintStyle } from '@shopify/react-native-skia';

/**
 * Diagnostic component covering Roadmap 08 steps for S-Pen hardware validation.
 * Features: Pressure Visualizer, Air Motion Normalization, Button Capture,
 * Graceful Degradation checks, and Palm Rejection verification.
 */
export const SPenDiagnostics = () => {
  const recorder = useRef(Skia.PictureRecorder());
  const picture = useRef<ReturnType<typeof Skia.Picture.Make> | null>(null);
  const [debugLog, setDebugLog] = useState<string[]>([]);

  // Telemetry state for UI overlay
  const [buttonPressed, setButtonPressed] = useState(false);
  const [airMotionVec, setAirMotionVec] = useState({ x: 0, y: 0 });

  const logInfo = (msg: string) => setDebugLog((prev) => [msg, ...prev].slice(0, 5));

  useEffect(() => {
    // STEP 4: Test bezpiecznej degradacji (Graceful Degradation)
    // Symulowany odczyt z natywnego modułu Kotlina
    const checkBluetoothHardware = async () => {
      const isBTEnabled = false; // Mocking BLE disabled state
      logInfo(`Hardware init: isAirMotionEnabled=${isBTEnabled}`);
      if (!isBTEnabled) {
        logInfo('Graceful Degradation: Switched to pure touch/basic stylus mode.');
      }
    };
    checkBluetoothHardware();
  }, []);

  const handlePointerMove = (e: any) => {
    // Expected incoming event format from raw JSI
    const { x, y, pressure, toolType, buttonState, accelerometer } = e;

    const canvas = recorder.current.getRecordingCanvas();
    if (!canvas) return;

    // STEP 5: Zweryfikuj dokładność odrzucania dłoni (Palm Rejection)
    if (toolType !== 'stylus') {
      // W trybie debugowania rysujemy na czerwono zignorowane punkty (palm/finger)
      const rejectPaint = Skia.Paint();
      rejectPaint.setColor(Skia.Color('rgba(255, 0, 0, 0.5)'));
      rejectPaint.setStyle(PaintStyle.Fill);
      canvas.drawCircle(x, y, 15, rejectPaint);
      picture.current = recorder.current.finishRecordingAsPicture();
      return;
    }

    // STEP 1: Wizualizator nacisku ("Pressure Visualizer")
    // JSI Pressure (0-4096). Zmieniamy zarówno grubość, jak i kolor.
    const normalizedPressure = pressure / 4096; 
    const strokeWidth = 1 + (normalizedPressure * 15);
    
    const penPaint = Skia.Paint();
    // Hue zależy od nacisku: lekki = niebieski, mocny = czerwony
    const r = Math.floor(normalizedPressure * 255);
    const b = 255 - r;
    penPaint.setColor(Skia.Color(`rgb(${r}, 0, ${b})`));
    penPaint.setStrokeWidth(strokeWidth);
    penPaint.setStyle(PaintStyle.Fill);

    canvas.drawCircle(x, y, strokeWidth / 2, penPaint);
    picture.current = recorder.current.finishRecordingAsPicture();

    // STEP 2: Normalizacja wektorów Air Motion
    if (accelerometer) {
      // Norm: [-1.0, 1.0]
      const nx = Math.max(-1.0, Math.min(1.0, accelerometer.x));
      const ny = Math.max(-1.0, Math.min(1.0, accelerometer.y));
      setAirMotionVec({ x: nx, y: ny });
    }

    // STEP 3: Przechwytywanie przycisku sprzętowego
    if (buttonState && !buttonPressed) {
      setButtonPressed(true);
      logInfo('S-Pen Button Clicked: Opening "AI Quick Menu"...');
    } else if (!buttonState && buttonPressed) {
      setButtonPressed(false);
    }
  };

  const onDraw = useDrawCallback((canvas) => {
    if (picture.current) {
      canvas.drawPicture(picture.current);
    }
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.overlay}>
        <Text style={styles.text}>S-Pen Hardware Diagnostics</Text>
        <Text style={styles.text}>Btn: {buttonPressed ? 'PRESSED (AI Menu)' : 'Released'}</Text>
        <Text style={styles.text}>AirVec: [{airMotionVec.x.toFixed(2)}, {airMotionVec.y.toFixed(2)}]</Text>
        <View style={styles.logs}>
          {debugLog.map((l, i) => <Text key={i} style={styles.logText}>{l}</Text>)}
        </View>
      </View>
      {/* View receives pointer events mapped to JSI in native code */}
      <View style={StyleSheet.absoluteFill} onPointerMove={handlePointerMove}>
        <SkiaView style={styles.canvas} onDraw={onDraw} mode="continuous" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  canvas: { flex: 1 },
  overlay: {
    position: 'absolute', top: 20, right: 20, zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.8)', padding: 10, borderRadius: 8,
  },
  text: { color: 'white', fontFamily: 'monospace', fontSize: 12 },
  logs: { marginTop: 10, borderTopWidth: 1, borderColor: '#555', paddingTop: 5 },
  logText: { color: '#00ff00', fontSize: 10, fontFamily: 'monospace' }
});
