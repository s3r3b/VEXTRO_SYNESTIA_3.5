// SYNESTIA — Expo Dynamic Config
// Enables New Architecture (Fabric + TurboModules), edge-to-edge Android 16,
// and configures 16KB memory page alignment for C++ JSI/S-Pen modules.
// NOTE: This file supersedes app.json. Delete app.json if both are present.

/** @type {import('expo/config').ExpoConfig} */
export default {
  expo: {
    name: 'SYNESTIA',
    slug: 'synestia-client',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'dark',

    // ─── NEW ARCHITECTURE (Fabric + TurboModules) ───────────────────────────
    // Required for JSI direct memory access (S-Pen, Skia SkPictureRecorder).
    newArchEnabled: true,

    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#0a0a0f',
    },

    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.synestia.client',
      // react-native-worklets podspec validation requires New Arch on iOS too.
    },

    android: {
      package: 'com.synestia.client',
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0a0a0f',
      },
      // ─── ANDROID 16 (API 36) — EDGE-TO-EDGE ────────────────────────────
      // RN 0.81 removes legacy SafeAreaView; this enforces full-bleed layout.
      edgeToEdgeEnabled: true,

      // ─── TARGET API 36 (Android 16) ─────────────────────────────────────
      targetSdkVersion: 36,
      minSdkVersion: 26,

      // ─── 16KB PAGE SIZE ALIGNMENT ────────────────────────────────────────
      // Android 16 raised memory page alignment for compiled objects from 4KB
      // to 16KB. Without this, C++ JSI modules (S-Pen, Skia) trigger
      // immediate Segmentation Fault on launch.
      // The flag is passed through gradle.properties to the CMake build system.
      gradleProperties: {
        'android.experimental.force16KPageAlignment': 'true',
      },
    },

    web: {
      favicon: './assets/favicon.png',
    },

    // ─── EXPO PLUGINS ────────────────────────────────────────────────────────
    plugins: [
    ],

    extra: {
      // Reserved for future EAS / runtime config injection.
      synestiaEnv: process.env.NODE_ENV ?? 'development',
    },
  },
};
