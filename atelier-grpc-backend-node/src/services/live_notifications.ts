export class LiveNotifications {
  static broadcast(userId: string, message: string) {
    console.log(`Broadcasting via WebSockets to user ${userId}: ${message}`);
  }
}
