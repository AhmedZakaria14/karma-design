import { NextRequest, NextResponse } from 'next/server';

interface InquiryPayload {
  name?: string;
  phone?: string;
  projectType?: string;
  location?: string;
  area?: string;
  budget?: string;
  details?: string;
  referenceProject?: string;
  locale?: string;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;

    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 40);
    const projectType = sanitizeText(body.projectType, 100);
    const location = sanitizeText(body.location, 160);
    const area = sanitizeText(body.area, 60);
    const budget = sanitizeText(body.budget, 80);
    const details = sanitizeText(body.details, 3000);
    const referenceProject = sanitizeText(body.referenceProject, 120);

    if (!name || !phone || !projectType) {
      return NextResponse.json(
        { ok: false, error: 'Required fields missing: name, phone, and projectType.' },
        { status: 400 }
      );
    }

    const referenceCode = `KAD-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceCode,
      receivedAt: new Date().toISOString(),
      summary: {
        name,
        phone,
        projectType,
        location,
        area,
        budget,
        detailsLength: details.length,
        referenceProject,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
