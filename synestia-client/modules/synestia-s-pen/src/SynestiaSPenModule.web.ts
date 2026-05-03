import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './SynestiaSPen.types';

type SynestiaSPenModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class SynestiaSPenModule extends NativeModule<SynestiaSPenModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(SynestiaSPenModule, 'SynestiaSPenModule');
