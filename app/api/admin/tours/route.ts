import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { getTours, saveTours, Tour } from '@/lib/tours';

async function checkAuth(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  const payload = await verifyToken(token);
  return payload?.role === 'admin';
}

export async function GET(req: NextRequest) {
  if (!await checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(getTours());
}

export async function POST(req: NextRequest) {
  if (!await checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const tours = getTours();
  const newTour: Tour = await req.json();
  newTour.id = `tour-${Date.now()}`;
  tours.push(newTour);
  saveTours(tours);
  return NextResponse.json(newTour);
}

export async function PUT(req: NextRequest) {
  if (!await checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const updated: Tour = await req.json();
  const tours = getTours();
  const idx = tours.findIndex(t => t.id === updated.id);
  if (idx === -1) return NextResponse.json({ error: 'Tour not found' }, { status: 404 });
  tours[idx] = updated;
  saveTours(tours);
  return NextResponse.json(updated);
}

export async function DELETE(req: NextRequest) {
  if (!await checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await req.json();
  const tours = getTours().filter(t => t.id !== id);
  saveTours(tours);
  return NextResponse.json({ success: true });
}
