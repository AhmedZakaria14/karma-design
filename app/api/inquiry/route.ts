import { base, apikey } from '@/lib/studio';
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

    const referenceCode = "KAD-" + crypto.randomUUID().replaceAll("-", "").slice(0,16).toUpperCase();
    const saved = await fetch(base + "/rest/v1/inquiries", {
      method: "POST",
      headers: { apikey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ref:referenceCode,name,phone,project_type:projectType,
        location,area,budget,details,reference_project:referenceProject}),
      signal: AbortSignal.timeout(12000)
    }).catch(() => null);
    if (saved?.status !== 201) return NextResponse.json({ok:false,error:body.locale === "ar"
      ? "تعذر تأكيد حفظ الطلب. حاول مرة أخرى أو تواصل عبر واتساب."
      : "Could not confirm your request. Please try again or contact us on WhatsApp."},{status:503});
    return NextResponse.json({ok:true,referenceCode});
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
