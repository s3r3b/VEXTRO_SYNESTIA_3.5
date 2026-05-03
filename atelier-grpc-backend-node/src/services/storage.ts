import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({ region: process.env.AWS_REGION || 'eu-central-1' });

// STEP 2: Pre-signed URLs for PUT
export async function generatePresignedUploadUrl(bucket: string, key: string, contentType: string = 'application/pdf') {
  // STEP 4: At-Rest Encryption (AES256)
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
    ServerSideEncryption: 'AES256'
  });
  // Url valid for 1 hour
  return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
}
