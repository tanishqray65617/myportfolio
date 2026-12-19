import type { CSSProperties, ReactNode } from 'react';

export interface TiltedCardProps {
  imageSrc: string;
  altText?: string;
  captionText?: string;
  containerWidth?: string | number;
  containerHeight?: string | number;
  imageWidth?: string | number;
  imageHeight?: string | number;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  glare?: number;
  shadow?: number;
  radius?: number;
  intro?: boolean;
  showTooltip?: boolean;
  backContent?: ReactNode;
  children?: ReactNode;
}

export function TiltedCardLayer(props: {
  depth?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}): ReactNode;

export default function TiltedCard(props: TiltedCardProps): ReactNode;
