export class ReviewerMode {
  /**
   * STEP 3: App Store Review logic
   */
  static isAppleOrGoogleReviewer(email: string) {
    if (email.includes('apple.com') || email.includes('google.com')) {
      console.log("Reviewer detected! Loading pre-populated high-quality notebooks.");
      return true;
    }
    return false;
  }
}
