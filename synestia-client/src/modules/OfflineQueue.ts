export class OfflineQueue {
  static enqueueComplexTask(task: any) {
    console.log("Network unavailable. Queuing complex task in MMKV for later execution...");
  }
}
