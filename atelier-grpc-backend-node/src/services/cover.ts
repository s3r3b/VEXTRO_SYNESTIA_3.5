import { generatePresignedUploadUrl } from './storage';

export class CoverEngine {
  /**
   * STEP 2: Generates metadata for notebook covers
   */
  static generateCoverMetadata(title: string, style: string = 'minimalist') {
    const hash = Array.from(title).reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hues = ['#1A1A1A', '#2A2A35', '#1F3A2D', '#3A1F1F', '#2D2D2D'];
    
    return {
      texture: 'matte_paper',
      typography: 'Inter-Bold',
      color: hues[hash % hues.length],
      customS3Url: null
    };
  }

  /**
   * Generates an S3 upload link for custom cover graphics
   */
  static async requestCustomCoverUpload(notebookId: string, userId: string) {
    const key = `covers/${userId}/${notebookId}.jpg`;
    const url = await generatePresignedUploadUrl(process.env.S3_BUCKET || 'synestia-assets', key, 'image/jpeg');
    return { uploadUrl: url, s3Key: key };
  }
}
