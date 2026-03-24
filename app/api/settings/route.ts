import { NextResponse } from 'next/server';
import { getSettings } from '@/lib/settings';

export async function GET() {
  const settings = getSettings();
  // Only expose safe public settings
  return NextResponse.json({
    showPrices: settings.showPrices,
    agencyWhatsApp: settings.agencyWhatsApp,
  });
}
