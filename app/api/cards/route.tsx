import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const HEX_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    const slug = String(body?.slug ?? '').trim();
    const primaryColor = String(body?.primary_color ?? '').trim();
    const bgColor = String(body?.bg_color ?? '').trim();

    if (!slug) {
      return NextResponse.json({ error: 'Missing slug' }, { status: 400 });
    }

    if (!HEX_REGEX.test(primaryColor) || !HEX_REGEX.test(bgColor)) {
      return NextResponse.json({ error: 'Invalid color format' }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
      return NextResponse.json({ error: 'Supabase config missing' }, { status: 500 });
    }

    const supabase = createClient(url, key, {
      auth: { persistSession: false },
    });

    const { data, error } = await supabase
      .from('nfc_cards')
      .update({
        primary_color: primaryColor,
        bg_color: bgColor,
      })
      .eq('slug', slug)
      .select('slug, primary_color, bg_color')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ card: data });
  } catch {
    return NextResponse.json({ error: 'Failed to update theme' }, { status: 500 });
  }
}