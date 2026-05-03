export class KillSwitch {
  static isEngaged = false;
  static check() {
    if (this.isEngaged) throw new Error("Kill Switch Engaged: API access restricted.");
  }
}
