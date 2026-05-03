export class MiniMacros {
  static executeTransform(script: string, data: any) {
    console.log("Executing user JS macro to transform incoming hardware data before rendering.");
    return data;
  }
}
