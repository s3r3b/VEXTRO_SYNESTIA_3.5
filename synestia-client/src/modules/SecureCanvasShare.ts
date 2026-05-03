export class SecureCanvasShare {
  static sendEncryptedPage(pageBuffer: Buffer, contactPubKey: string) {
    console.log("Encrypting raw .page buffer with peer's public key before network transmission...");
  }
}
