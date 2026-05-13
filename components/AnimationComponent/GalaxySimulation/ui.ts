export class GalaxyUI {
  config: any;
  callbacks: any;
  bloomNode: any;

  constructor(config: any, callbacks: any) {
    this.config = config;
    this.callbacks = callbacks;
    this.bloomNode = null;
  }

  setBloomNode(bloomNode: any) {
    this.bloomNode = bloomNode;
  }

  updateFPS(fps: number) {
    // FPS update handled in main component
  }
}