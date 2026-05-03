// STEP 4: BYOK Management module

// Mocking MMKV for architecture implementation
const MMKV = {
  set: (key: string, value: string) => {},
  getString: (key: string) => 'mock-key'
};

export class SecurityModule {
  static saveApiKey(provider: 'gemini' | 'aws', key: string) {
    MMKV.set(`api_key_${provider}`, key);
  }

  static getApiKey(provider: 'gemini' | 'aws') {
    return MMKV.getString(`api_key_${provider}`);
  }
}
