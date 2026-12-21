type GalleryItem = { image: string; label: string; alt?: string; link?: string };
export default function AccordionGallery(props: {
  items: GalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: 'hover' | 'click';
  overlayColor?: string;
  radius?: number;
  orientation?: 'horizontal' | 'vertical';
}): import('react').ReactNode;
