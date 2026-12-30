import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const supabase = createClient();

  const { data: user, error } = await supabase
    .from('nfc_cards')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !user) {
    notFound();
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>{user.full_name}</h1>
      <p><strong>{user.role_title}</strong></p>
      <p>{user.bio}</p>
      {user.phone && <p>الهاتف: {user.phone}</p>}
    </div>
  );
}