import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/config';
import InfluencerVisit from '@/app/models/InfluencerVisit';

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    if (!body?.name || !body?.phone || !body?.instagramHandle || !body?.preferredVisitDate) {
      return NextResponse.json(
        { success: false, message: 'Name, Phone, Instagram Handle, and Visit Date are required.' },
        { status: 400 }
      );
    }

    const doc = await InfluencerVisit.create({
      name: body.name,
      phone: body.phone,
      email: body.email || '',
      instagramHandle: body.instagramHandle,
      followersCount: body.followersCount || '',
      preferredVisitDate: body.preferredVisitDate,
      preferredTimeSlot: body.preferredTimeSlot || 'Afternoon (12 PM - 4 PM)',
      notes: body.notes || '',
    });

    return NextResponse.json({ success: true, data: doc }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: err.message || 'Failed to submit visit request.' },
      { status: 500 }
    );
  }
}
