import { NextRequest, NextResponse } from 'next/server';
import { sendBookingConfirmation } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, tourName, date, people, notes, locale } = body;

    if (!name || !email || !tourName || !date || !people) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await sendBookingConfirmation({ to: email, name, tourName, date, people, phone, notes, locale: locale || 'en' });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Booking email error:', error);
    // Return success even if email fails so UX is not broken
    return NextResponse.json({ success: true, warning: 'Email may not have been sent' });
  }
}
