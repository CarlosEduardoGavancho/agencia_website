import fs from 'fs';
import path from 'path';

const TOURS_FILE = path.join(process.cwd(), 'data', 'tours.json');

export type Tour = {
  id: string;
  title: { en: string; es: string; pt: string };
  description: { en: string; es: string; pt: string };
  location: string;
  duration: { en: string; es: string; pt: string };
  durationType: 'fullday' | 'halfday';
  priceSoles: number;
  priceUSD: number | null;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  badge: { en: string; es: string; pt: string } | null;
  badgeColor: string | null;
  image: string;
  includes: { en: string[]; es: string[]; pt: string[] };
  visible: boolean;
};

export function getTours(): Tour[] {
  const data = fs.readFileSync(TOURS_FILE, 'utf-8');
  return JSON.parse(data);
}

export function saveTours(tours: Tour[]): void {
  fs.writeFileSync(TOURS_FILE, JSON.stringify(tours, null, 2));
}

export function getTourById(id: string): Tour | undefined {
  return getTours().find(t => t.id === id);
}
