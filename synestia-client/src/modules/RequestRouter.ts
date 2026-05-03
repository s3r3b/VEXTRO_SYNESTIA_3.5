export class RequestRouter {
  static routeRequest(taskComplexity: number, isOnline: boolean) {
    if (taskComplexity < 3 || !isOnline) {
      console.log("Routing to Edge AI (Gemini Nano)");
      return 'EDGE';
    } else {
      console.log("Routing to Cloud AI (Gemini 1.5 Pro)");
      return 'CLOUD';
    }
  }
}
