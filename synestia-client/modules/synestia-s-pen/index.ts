// Reexport the native module. On web, it will be resolved to SynestiaSPenModule.web.ts
// and on native platforms to SynestiaSPenModule.ts
export { default } from './src/SynestiaSPenModule';
export { default as SynestiaSPenView } from './src/SynestiaSPenView';
export * from  './src/SynestiaSPen.types';
