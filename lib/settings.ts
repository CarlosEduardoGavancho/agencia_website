import fs from 'fs';
import path from 'path';

const SETTINGS_FILE = path.join(process.cwd(), 'data', 'settings.json');

export type Settings = {
  showPrices: boolean;
  showChatbot: boolean;
  showSatisfactionStats: boolean;
  showAcclimatizationChat: boolean;
  agencyWhatsApp: string;
  agencyEmail: string;
  agencyPhone1: string;
  agencyPhone2: string;
  facebookPage: string;
};

export function getSettings(): Settings {
  const data = fs.readFileSync(SETTINGS_FILE, 'utf-8');
  return JSON.parse(data);
}

export function saveSettings(settings: Settings): void {
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2));
}
