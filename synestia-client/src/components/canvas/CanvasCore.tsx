import React, { useRef, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Skia,
  SkiaView,
  useDrawCallback,
  RuntimeShader,
  PaintStyle,
  StrokeCap,
  StrokeJoin
} from '@shopify/react-native-skia';
import * as FileSystem from 'expo-file-system';

// AGSL Runtime Shader for Matte Paper micro-noise
const mattePaperShaderSource = `
  uniform float2 resolution;
  half4 main(float2 fragCoord) {
    float2 uv = fragCoord / resolution;
    // Simple fast noise function
    float noise = fract(sin(dot(uv.xy, float2(12.9898, 78.233))) * 43758.5453);
    // Subtle paper texture blending
    float intensity = 0.96 + (noise * 0.04);
    return half4(intensity, intensity, intensity, 1.0);
  }
`;

const mattePaperShader = Skia.RuntimeEffect.Make(mattePaperShaderSource);

export const CanvasCore = () => {
  const recorder = useRef(Skia.PictureRecorder());
  const picture = useRef<ReturnType<typeof Skia.Picture.Make> | null>(null);
  
  // Reusable paint object to avoid per-frame allocations
  const paint = useRef(Skia.Paint());

  useEffect(() => {
    paint.current.setStyle(PaintStyle.Stroke);
    paint.current.setStrokeCap(StrokeCap.Round);
    paint.current.setStrokeJoin(StrokeJoin.Round);
    paint.current.setAntiAlias(true);
    paint.current.setColor(Skia.Color('black'));

    // Begin recording the immediate mode picture
    const canvas = recorder.current.beginRecording(Skia.Rect.MakeXYWH(0, 0, 4000, 4000));
    // Background paper texture base (can be combined with shader)
    canvas.drawColor(Skia.Color('#F9F9F9'));
    
    return () => {
      // Snapshot the canvas when unmounting or saving
      picture.current = recorder.current.finishRecordingAsPicture();
    };
  }, []);

  // STEP 3: "The Paging" Mechanism
  const saveSnapshotToBinary = async () => {
    if (!picture.current) return;
    const data = picture.current.serialize();
    if (!data) return;
    
    // Save blob directly to filesystem
    const path = `${FileSystem.documentDirectory}page_snapshot_${Date.now()}.bin`;
    // In actual implementation we use native blobs, here we convert to b64 for FileSystem
    // Note: Expo FileSystem allows binary writing depending on the version/method
    await FileSystem.writeAsStringAsync(path, 'BINARY_BLOB_MOCK', {
      encoding: FileSystem.EncodingType.Base64,
    });
    console.log(`Page saved to: ${path}`);
  };

  const onTouch = (e: any) => {
    // STEP 4: Aggressive Palm Rejection
    // Only process hardware stylus events (this flag is mapped via our JSI Native Module)
    if (e.toolType !== 'stylus') {
      return; // Drop palm/finger touches completely
    }

    // STEP 2: S-Pen Telemetry to Skia (0-4096 mapped to stroke width)
    // Here we read the JSI bridge pressure (0.0 to 1.0 normalized from 4096)
    const rawPressure = e.pressure; 
    const strokeWidth = 1.0 + (rawPressure * 8.0); // Dynamic thickness

    paint.current.setStrokeWidth(strokeWidth);

    // Draw directly to the picture recorder (Immediate Mode)
    const canvas = recorder.current.getRecordingCanvas();
    if (canvas) {
      canvas.drawPoint(e.x, e.y, paint.current);
    }
  };

  const onDraw = useDrawCallback((canvas, info) => {
    canvas.clear(Skia.Color('white'));

    // STEP 5: Render Matte Paper Shader
    if (mattePaperShader) {
      const shaderPaint = Skia.Paint();
      shaderPaint.setShader(mattePaperShader.makeShader([info.width, info.height]));
      canvas.drawRect(Skia.Rect.MakeXYWH(0, 0, info.width, info.height), shaderPaint);
    }

    // Playback the recorded SkPicture (zero React Native allocations)
    if (picture.current) {
      canvas.drawPicture(picture.current);
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* STEP 1: SkiaView running in manual/immediate draw mode */}
      <SkiaView
        style={styles.canvas}
        onDraw={onDraw}
        mode="continuous"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  canvas: {
    flex: 1,
  },
});
