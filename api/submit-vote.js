import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Metode tidak diizinkan' });
  }

  try {
    const { nama, kandidat } = req.body;

    const { error } = await supabase
      .from('votes')
      .insert([{ nama, kandidat }]);

    if (error) throw error;

    res.status(200).json({ message: 'Suara berhasil direkam!' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal merekam suara', error: err.message });
  }
}

