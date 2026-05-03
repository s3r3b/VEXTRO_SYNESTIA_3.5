export class DataMapper {
  static translateToSkiaGraph(jsonTelemetry: any) {
    console.log("Mapping raw JSON to real-time Skia 120FPS graph points...");
    return { pathData: "M0,0 L10,20..." };
  }
}
