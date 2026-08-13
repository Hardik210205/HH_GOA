export type RenderMode = 'pfp' | 'id-card';

export type CanvasTheme = 'emerald' | 'sunset' | 'ocean';

export interface ImageCropState {
  x: number;       // Offset X in pixels
  y: number;       // Offset Y in pixels
  scale: number;   // Zoom factor (0.5 to 2.5, default 1.0 = 100%)
  rotation: number;// Rotation in degrees (-180 to 180)
}

export interface BuilderDetails {
  name: string;
  stack: string;
  builderTitle: string;
  cardId: string;
  theme: CanvasTheme;
}

export interface PresetAvatar {
  id: string;
  name: string;
  url: string;
}
