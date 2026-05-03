export class CDNService {
  /**
   * STEP 3: Global CDN
   */
  static getAssetUrl(s3Key: string) {
    const cdnDomain = process.env.CDN_DOMAIN || 'https://cdn.synestia.io';
    return `${cdnDomain}/${s3Key}`;
  }
}
