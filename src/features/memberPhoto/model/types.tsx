// Local
import { PhotoFrame } from '../../../shared/lib/photoFrame';

export interface PickedPhoto {
  url: string;
  image: HTMLImageElement;
  frame: PhotoFrame;
}

export interface ChosenPhoto {
  source: string;
  frame: PhotoFrame;
}
