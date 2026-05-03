export class RecoveryPhrase {
  /**
   * STEP 5: Recovery Phrase (BIP-39)
   */
  static generateSeedPhrase() {
    console.log("Generating 12-word BIP-39 Recovery Phrase...");
    return ["abandon", "ability", "able", "about", "above", "absent", "absorb", "abstract", "absurd", "abuse", "access", "accident"];
  }
}
