// Kuesioner kuis kartu investor #MelekMarket — mengikuti doc "Konsep Kartu Investor #MelekMarket" (disetujui Leo).
// Hiburan & edukasi: tanpa nama emiten, tanpa janji hasil, tanpa ajakan beli/jual. Bukan profil risiko resmi.
// Opsi: [teks, poin, gaya ('jaga'|'jelajah'|'buru'|null), flag]
export const SECTIONS = ['Jam Terbang', 'Ilmu', 'Mental & Gaya'];
export const QUESTIONS = [
  { s: 0, q: 'Kalau ada uang nganggur, paling banyak kamu taruh di mana?', o: [
    ['Tabungan atau e-wallet', 0], ['Deposito atau emas', 1], ['Reksa dana', 2], ['Saham atau obligasi', 3]] },
  { s: 0, q: 'Udah punya rekening efek (akun saham)?', o: [
    ['Belum', 0], ['Lagi proses daftar', 1], ['Punya, tapi jarang dipakai', 2], ['Punya dan aktif dipakai', 3]] },
  { s: 0, q: 'Udah berapa lama kamu investasi saham?', o: [
    ['Belum pernah', 0], ['Kurang dari 1 tahun', 1], ['1–3 tahun', 2], ['Lebih dari 3 tahun, pernah ngerasain pasar anjlok', 3]] },
  { s: 0, q: 'Seberapa sering kamu transaksi saham?', o: [
    ['Belum pernah', 0, null], ['Beberapa kali setahun', 1, 'jaga'], ['Kira-kira sebulan sekali', 2, 'jelajah'], ['Tiap minggu, bahkan tiap hari', 2, 'buru', 'harian']] },
  { s: 1, q: 'Di bursa Indonesia, 1 lot saham itu berapa lembar?', ok: 1, o: [
    ['10 lembar'], ['100 lembar'], ['500 lembar'], ['1.000 lembar']] },
  { s: 1, q: 'Saham A punya PER 8x, rata-rata industrinya 15x. Artinya…', ok: 2, o: [
    ['Pasti lagi diskon, borong!'], ['Perusahaannya pasti lagi rugi'], ['Relatif lebih murah, tapi cek dulu kenapa'], ['PER gak ada hubungannya sama harga']] },
  { s: 1, q: 'Dividen itu apa?', ok: 0, o: [
    ['Bagian laba yang dibagikan ke pemegang saham'], ['Biaya admin tahunan dari sekuritas'], ['Bunga dari utang perusahaan'], ['Kenaikan harga saham']] },
  { s: 1, q: 'Diversifikasi yang bener itu…', ok: 3, o: [
    ['Beli satu saham yang paling yakin aja'], ['Beli 20 saham, tapi sektornya sama semua'], ['Ganti-ganti saham tiap hari'], ['Sebar ke beberapa sektor atau instrumen sesuai tujuan']] },
  { s: 2, q: 'Portofoliomu turun 20%. Kamu…', o: [
    ['Panik, jual semua', 0, null], ['Diem aja, nunggu', 1, 'jaga'], ['Cek lagi fundamentalnya', 3, 'jelajah'], ['Tambah beli, kalau alasannya masih valid', 3, 'buru']] },
  { s: 2, q: 'Ada yang bilang, “Saham X pasti naik 50% minggu ini!” Kamu…', o: [
    ['Langsung beli', 0, 'buru', 'gorengan'], ['Beli dikit, siapa tau', 1, 'buru'], ['Cek laporan keuangan dan volumenya dulu', 3, 'jelajah'], ['Skip. Gak ada yang pasti di pasar', 3, 'jaga']] },
  { s: 2, q: 'Tujuan utama kamu investasi?', o: [
    ['Uangnya aman, gak banyak goyang', 0, 'jaga'], ['Tumbuh jangka panjang', 0, 'jelajah'], ['Cuan cepat', 0, 'buru'], ['Penghasilan rutin dari dividen', 0, 'jaga']] },
  { s: 2, q: 'Dana daruratmu cukup buat berapa lama?', o: [
    ['Belum punya', 10], ['Kurang dari 3 bulan', 40], ['3–6 bulan', 70], ['Lebih dari 6 bulan', 100]] },
];

export const STYLES = { jaga: 'Penjaga', jelajah: 'Penjelajah', buru: 'Pemburu' };

// Jawaban (index 0-3 per soal) -> kartu 1..6 + skor 0-100
export function scoreToCard(a) {
  const pts = i => QUESTIONS[i].o[a[i]][1] || 0;
  const jtRaw = pts(0) + pts(1) + pts(2) + pts(3);                                     // max 11
  const ilRaw = [4, 5, 6, 7].reduce((s, i) => s + (a[i] === QUESTIONS[i].ok ? 3 : 0), 0); // max 12
  const meRaw = pts(8) + pts(9);                                                        // max 6
  const jt = Math.round(jtRaw / 11 * 100), il = Math.round(ilRaw / 12 * 100), me = Math.round(meRaw / 6 * 100);
  const total = Math.round(.4 * jt + .4 * il + .2 * me);
  let card = total < 25 ? 1 : total < 50 ? 2 : total < 75 ? 3 : 4;
  if (a[1] === 0 && a[2] === 0 && a[0] === 0) card = 1;                  // belum pernah + uang di tabungan
  if (card === 4 && !(a[2] === 3 && ilRaw >= 9)) card = 3;               // Master butuh >3 thn & ilmu kuat
  const flags = [3, 9].map(i => QUESTIONS[i].o[a[i]][3]).filter(Boolean);
  if (jt >= 50 && (il < 50 || meRaw <= 2) && flags.length) card = 5;     // Pemburu Gorengan
  if (card === 4 && ilRaw === 12) card = 6;                               // Legenda
  const votes = { jaga: 0, jelajah: 0, buru: 0 };
  [3, 8, 9, 10].forEach(i => { const g = QUESTIONS[i].o[a[i]][2]; if (g) votes[g]++; });
  const top = Math.max(...Object.values(votes));
  const style = top === 0 ? 'jelajah' : (votes.jelajah === top ? 'jelajah' : Object.keys(votes).find(k => votes[k] === top));
  return { card, jt, il, me, total, hp: pts(11), style };
}

export const RESULTS = [
  { why: 'Kamu lagi di tahap ngumpulin niat dan info. Santai, semua investor juga mulai dari telur.',
    next: ['Siapin dana darurat dulu', 'Kenali instrumennya: tabungan, reksa dana, obligasi, saham', 'Ikut webinar “Belajar Saham dari Nol”'] },
  { why: 'Kamu udah mulai dan rajin belajar. Sekarang tinggal jaga konsistensinya.',
    next: ['Beli rutin tiap bulan, gak usah nunggu waktu yang “pas”', 'Mulai belajar baca laporan keuangan', 'Atur alokasi aset sesuai tujuanmu'] },
  { why: 'Kamu udah punya jam terbang dan tahan banting. Tantangan berikutnya: jangan jumawa.',
    next: ['Bikin jurnal investasi: kenapa beli, kenapa jual', 'Perluas diversifikasi', 'Rebalancing rutin sesuai rencana'] },
  { why: 'Kamu disiplin, sabar, dan investasi pakai rencana, bukan pakai mood.',
    next: ['Bangun aliran dividen buat jangka panjang', 'Eksplor lintas instrumen', 'Ngobrol 1-on-1 bareng Leo'] },
  { why: 'Nyalimu gede banget! Tapi ikut-ikutan info “pasti naik” itu risikonya tinggi. Kartu ini peringatan, bukan panutan.',
    next: ['Pasang aturan cut loss dari awal', 'Belajar money management', 'Cek fundamental sebelum beli'] },
  { why: 'Jam terbang tinggi, ilmu lengkap, mental kuat. Ini level yang jarang banget.',
    next: ['Bagi ilmumu ke temen yang baru mulai', 'Tetap rendah hati, pasar selalu bisa ngagetin', 'Ngobrol 1-on-1 bareng Leo'] },
];

export const OPEN_ACCOUNT_URL = 'https://simplifikasi.yb.co.id/376';
