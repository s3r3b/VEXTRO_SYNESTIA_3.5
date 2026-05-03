export class MetricsAggregator {
  static reportClientMetrics(fps: number, lagMs: number) {
    console.log(`Aggregating client performance: FPS=${fps}, ComputationLag=${lagMs}ms`);
  }
}
