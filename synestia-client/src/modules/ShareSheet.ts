import { Share } from 'react-native';

export class ShareSheetModule {
  /**
   * STEP 3: System Share Sheet
   */
  static async shareFile(uri: string, type: 'pdf' | 'synestia') {
    try {
      const result = await Share.share({
        url: uri,
        title: `Share SYNESTIA ${type.toUpperCase()}`,
        message: `Sharing from SYNESTIA: ${uri}`
      });
      return result;
    } catch (error) {
      console.error("Share failed", error);
    }
  }
}
