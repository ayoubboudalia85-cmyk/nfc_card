import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: card, error } = await supabase
    .from('nfc_cards')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !card) {
    notFound();
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>{card.full_name || card.slug || 'غير متوفر'}</h1>
      {card.role_title && <p><strong>{card.role_title}</strong></p>}
      {card.bio && <p>{card.bio}</p>}
      {card.phone && <p>الهاتف: {card.phone}</p>}
    </div>
  );
}