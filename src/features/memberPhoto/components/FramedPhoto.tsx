// Local
import { frameScale, PhotoFrame } from '../../../shared/lib/photoFrame';
import { CropImage } from '../styles/index';
import { FramedCircle } from '../styles/FramedPhoto';

interface IFramedPhotoProps {
  source: string;
  frame: PhotoFrame;
  size: number;
}

export function FramedPhoto({ source, frame, size }: IFramedPhotoProps) {
  const ratio = size / frame.viewport;
  const scale = frameScale(frame) * ratio;
  return (
    <FramedCircle $size={size}>
      <CropImage
        src={source}
        alt=""
        $width={frame.imageWidth * scale}
        $height={frame.imageHeight * scale}
        $x={frame.offsetX * ratio}
        $y={frame.offsetY * ratio}
      />
    </FramedCircle>
  );
}
