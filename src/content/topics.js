import t1 from './notes/Topik_01_Pengenalan_Pendidikan_Inklusif.md?raw'
import t2 from './notes/Topik_02_Dasar_Pendidikan_Inklusif.md?raw'
import t3 from './notes/Topik_03_Teori_dalam_Pendidikan_Inklusif.md?raw'
import t4 from './notes/Topik_04_Model_PdP_Inklusif.md?raw'
import t5 from './notes/Topik_05_Kepelbagaian_Murid.md?raw'
import t6 from './notes/Topik_06_Pengurusan_Bilik_Darjah_Inklusif.md?raw'
import t7 from './notes/Topik_07_Sosioemosi_dan_Tingkah_Laku.md?raw'
import t8 from './notes/Topik_08_Isu_Cabaran_dan_Persepsi.md?raw'
import t9 from './notes/Topik_09_Adaptasi_BBM_dan_Arahan_PdP.md?raw'
import t10 from './notes/Topik_10_Perancangan_PdP_Inklusif.md?raw'

export const TOPICS = [
  {
    id: 1, slug: 'pengenalan', title: 'Pengenalan Pendidikan Inklusif',
    short: 'Konsep, jenis, pelaksanaan, ciri, kepentingan, peranan, dan pengesanan awal.',
    color: '#7ce7c4', position: [0, 1.2, -4.2], room: 'Lobi Asas',
    subtopics: ['Definisi & konsep', 'Inklusif penuh vs separa', 'Proses pemilihan/kriteria/penempatan', 'Ciri & kepentingan', 'Peranan pelaksana', 'Pengesanan awal murid'],
    example: 'Murid disleksia belajar topik yang sama dalam kelas arus perdana dengan teks jelas, masa tambahan, dan pilihan jawapan lisan.',
    hotspots: [
      { id: 'h1', label: 'Papan Konsep', text: 'Inklusif bermakna murid hadir, turut serta, dan mendapat sokongan - bukan sekadar duduk dalam kelas.', pos: [-1.8, 1.4, -1.2] },
      { id: 'h2', label: 'Sudut Peranan', text: 'Guru arus perdana, GPK, PPM, pentadbir, ibu bapa, dan rakan sebaya ada peranan masing-masing.', pos: [1.7, 1.2, -0.8] },
    ],
    content: t1,
  },
  {
    id: 2, slug: 'dasar', title: 'Dasar Pendidikan Inklusif di Malaysia',
    short: 'Akta, peraturan, RPI/IEP, dan dasar antarabangsa.',
    color: '#8ec5ff', position: [3.2, 1.1, -2.4], room: 'Bilik Dasar',
    subtopics: ['Akta Pendidikan 1996', 'Akta OKU 2008', 'RPM 2026-2035', 'Peraturan Pendidikan Khas 2013', 'RPI/IEP', 'Salamanca, UNCRPD, SDG 4'],
    example: 'RPI murid menyatakan objektif, penyesuaian masa, sokongan GPK, dan semakan kemajuan setiap 6 minggu.',
    hotspots: [
      { id: 'h1', label: 'Fail RPI', text: 'RPI jadi jambatan antara dasar dan amalan sebenar di bilik darjah.', pos: [-1.4, 1.1, -1.4] },
      { id: 'h2', label: 'Papan Dasar', text: 'Dasar nasional beri prosedur; dasar antarabangsa beri prinsip hak dan ekuiti.', pos: [1.5, 1.5, -1.1] },
    ],
    content: t2,
  },
  {
    id: 3, slug: 'teori', title: 'Teori dalam Pendidikan Inklusif',
    short: 'Konstruktivisme sosial, PBIS, dan Ekologi Bronfenbrenner.',
    color: '#cdb4ff', position: [4.4, 1.1, 0.8], room: 'Makmal Teori',
    subtopics: ['Konstruktivisme sosial', 'Scaffolding & ZPD', 'PBIS', 'Bronfenbrenner'],
    example: 'Guru guna scaffolding: mula dengan rangka ayat bergambar, kemudian kurangkan sokongan bila murid makin mahir.',
    hotspots: [
      { id: 'h1', label: 'Tangga Scaffolding', text: 'Sokongan sementara dikurang bila murid semakin berdikari.', pos: [-1.6, 1.3, -1.1] },
      { id: 'h2', label: 'Bulatan Ekologi', text: 'Murid dipengaruhi mikrosistem, mesosistem, eksosistem dan makrosistem.', pos: [1.6, 1.4, -1.0] },
    ],
    content: t3,
  },
  {
    id: 4, slug: 'model-pdp', title: 'Model Pengajaran dan Pembelajaran Inklusif',
    short: 'DI, UDL, perbandingan, dan co-teaching.',
    color: '#ffd166', position: [3.0, 1.1, 3.4], room: 'Studio PdP',
    subtopics: ['Differentiated Instruction', 'UDL (Representation, Engagement, Expression)', 'UDL vs DI', 'Co-teaching 6 model'],
    example: 'UDL: semua murid boleh akses video bersari kata; DI: kumpulan sokongan dapat teks lebih ringkas semasa aktiviti.',
    hotspots: [
      { id: 'h1', label: 'Stesen DI', text: 'Bezakan kandungan, proses, produk atau persekitaran - objektif utama kekal.', pos: [-1.7, 1.2, -1.2] },
      { id: 'h2', label: 'Papan UDL', text: 'UDL rancang dari awal; DI laras responsif semasa PdP.', pos: [1.5, 1.5, -1.0] },
    ],
    content: t4,
  },
  {
    id: 5, slug: 'kepelbagaian', title: 'Kepelbagaian Murid dalam Bilik Darjah Inklusif',
    short: 'MBPK, G&T, sosio-budaya, sosio-ekonomi, dan murid asing/pelarian.',
    color: '#ff9f80', position: [0, 1.1, 4.4], room: 'Galeri Kepelbagaian',
    subtopics: ['MBPK: fizikal, LD, penglihatan, pendengaran', 'Gifted & Talented', 'Sosio-budaya/CRT', 'Sosio-ekonomi/pedalaman', 'Murid asing/pelarian'],
    example: 'Murid G&T diberi enrichment bajet jamuan guna pecahan/peratus, manakala murid lain kuasai objektif asas yang sama.',
    hotspots: [
      { id: 'h1', label: 'Profil Murid', text: 'Kepelbagaian bukan masalah - ia realiti bilik darjah yang perlu dirancang.', pos: [-1.5, 1.3, -1.2] },
      { id: 'h2', label: 'Sudut CRT', text: 'Contoh dan aktiviti perlu hormat latar budaya, bahasa, dan pengalaman murid.', pos: [1.6, 1.3, -1.0] },
    ],
    content: t5,
  },
  {
    id: 6, slug: 'pengurusan-bilik', title: 'Pengurusan Bilik Darjah Inklusif',
    short: 'Bahasa inklusif, susun atur, sensori, rutin dan struktur.',
    color: '#95f2d9', position: [-3.0, 1.1, 3.4], room: 'Bilik Darjah Model',
    subtopics: ['Bahasa inklusif', 'Susun atur ruang', 'Persekitaran sensori', 'Rutin & struktur visual'],
    example: 'Sudut tenang dengan kad emosi dan timer pasir 2 minit membantu murid kawal diri tanpa dihukum.',
    hotspots: [
      { id: 'h1', label: 'Sudut Tenang', text: 'Ruang regulasi emosi, bukan ruang denda.', pos: [-1.8, 1.1, -0.9] },
      { id: 'h2', label: 'Jadual Visual', text: 'Rutin boleh diramal kurangkan kebimbangan dan tingkah laku mencabar.', pos: [1.4, 1.6, -1.2] },
    ],
    content: t6,
  },
  {
    id: 7, slug: 'sosioemosi', title: 'Sosioemosi dan Tingkah Laku',
    short: 'Faham tingkah laku mencabar dan strategi sokongan positif.',
    color: '#f4a261', position: [-4.4, 1.1, 0.8], room: 'Bilik Sokongan',
    subtopics: ['Memahami tingkah laku mencabar', 'ABC/fungsi tingkah laku', 'Peraturan positif', 'Peneguhan & hubungan positif'],
    example: 'Murid koyak kertas bila dapat bacaan panjang. Guru pecahkan tugasan, beri audio, dan ajar murid guna kad "Saya perlukan bantuan".',
    hotspots: [
      { id: 'h1', label: 'Carta ABC', text: 'Lihat Antecedent-Behavior-Consequence sebelum buat intervensi.', pos: [-1.5, 1.4, -1.2] },
      { id: 'h2', label: 'Kad Peneguhan', text: 'Pujian spesifik: "Saya nampak kamu tunggu giliran. Itu membantu kumpulan."', pos: [1.6, 1.2, -1.0] },
    ],
    content: t7,
  },
  {
    id: 8, slug: 'isu-cabaran', title: 'Isu, Cabaran dan Persepsi Guru',
    short: 'Isu sistem, cabaran bilik darjah, kolaborasi, etika, persepsi.',
    color: '#ff7b7b', position: [-3.2, 1.1, -2.4], room: 'Bilik Refleksi Guru',
    subtopics: ['Latihan & kesediaan guru', 'Kurikulum/pentaksiran/sumber', 'Cabaran kolaborasi', 'Etika profesional', 'Persepsi masyarakat'],
    example: 'Guru guna template RPH inklusif mingguan supaya masa perancangan lebih terurus, dan bincang strategi dengan GPK seminggu awal.',
    hotspots: [
      { id: 'h1', label: 'Meja Kolaborasi', text: 'Guru arus perdana, GPK, PPM dan pentadbir perlu koordinasi jelas.', pos: [-1.6, 1.1, -1.0] },
      { id: 'h2', label: 'Kod Etika', text: 'Kerahsiaan, keadilan, dan tiada diskriminasi adalah asas profesional.', pos: [1.5, 1.5, -1.1] },
    ],
    content: t8,
  },
  {
    id: 9, slug: 'adaptasi-bbm', title: 'Adaptasi, BBM dan Arahan PdP',
    short: 'Adaptasi/modifikasi, BBM, teknologi, AT, dan prinsip 4S.',
    color: '#72efdd', position: [-1.7, 1.1, -4.8], room: 'Makmal BBM & AT',
    subtopics: ['Adaptasi vs modifikasi', 'Adaptasi bahan/arahan/pentaksiran', 'BBM inklusif', 'Teknologi & AT', 'Prinsip 4S'],
    example: 'Murid disleksia guna text-to-speech untuk baca arahan; objektif pembelajaran kekal sama, cuma cara akses diubah.',
    hotspots: [
      { id: 'h1', label: 'Stesen AT', text: 'Text-to-speech, AAC, dan keyboard alternatif kurangkan halangan akses.', pos: [-1.7, 1.2, -1.0] },
      { id: 'h2', label: 'Kad 4S', text: 'Short, Simple, Show, Stress - arahan jelas untuk murid mudah keliru.', pos: [1.5, 1.4, -1.1] },
    ],
    content: t9,
  },
  {
    id: 10, slug: 'rph', title: 'Perancangan PdP Pendidikan Inklusif',
    short: 'RPH SMART, pentaksiran, simulasi, dan refleksi inklusif.',
    color: '#a0c4ff', position: [1.7, 1.1, -4.8], room: 'Studio RPH',
    subtopics: ['Objektif SMART', 'Langkah PdP inklusif', 'Soalan berbeza aras', 'Pentaksiran inklusif', 'Simulasi & refleksi'],
    example: 'RPH menyatakan objektif sama untuk semua, tetapi sediakan pilihan lisan/visual/bertulis serta sokongan DI/UDL.',
    hotspots: [
      { id: 'h1', label: 'Templat RPH', text: 'RPH inklusif mesti ada objektif, adaptasi, sokongan, pentaksiran dan refleksi.', pos: [-1.5, 1.3, -1.2] },
      { id: 'h2', label: 'Sudut Refleksi', text: 'Selepas PdP: apa berjaya, siapa belum kuasai, apa ubah suai seterusnya.', pos: [1.6, 1.2, -1.0] },
    ],
    content: t10,
  },
]
