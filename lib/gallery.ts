import fs from 'fs';
import path from 'path';

export type GalleryItem = {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  tour: string;
  tourId: string;
  size: 'large' | 'small';
};

export function getGallery(): GalleryItem[] {
  const file = path.join(process.cwd(), 'data', 'gallery.json');
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}