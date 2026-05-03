export class StudentValidation {
  static verifyEduEmail(email: string) {
    if (email.endsWith('.edu')) {
      console.log(`Student discount applied to ${email}`);
      return true;
    }
    return false;
  }
}
