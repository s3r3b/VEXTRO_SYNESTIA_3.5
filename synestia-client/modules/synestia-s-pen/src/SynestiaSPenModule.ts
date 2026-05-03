import { NativeModule, requireNativeModule } from 'expo';

import { SynestiaSPenModuleEvents } from './SynestiaSPen.types';

declare class SynestiaSPenModule extends NativeModule<SynestiaSPenModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<SynestiaSPenModule>('SynestiaSPen');
