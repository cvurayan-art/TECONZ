export type ServiceIndex = 0 | 1 | 2;
export interface ServiceMotion {
  play(index: ServiceIndex): void;
  destroy(): void;
}
export function mountServiceMotion(root: HTMLElement): ServiceMotion;
