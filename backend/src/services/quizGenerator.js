const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;
let genAI = null;

if (apiKey && apiKey !== 'your-gemini-api-key') {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
  } catch (err) {
    console.warn('⚠️ Gemini API client initialization notice:', err.message);
  }
}

/**
 * Builds standard system & user prompts for Gemini AI
 */
function buildPrompt(extractedText, config) {
  return `Anda adalah pembuat konten pendidikan expert yang menspesialisasi diri dalam membuat kuis pilihan ganda berbahasa Indonesia.
Buat soal-soal berkualitas tinggi yang menguji pemahaman, bukan hanya menghafal.

## MATERI PEMBELAJARAN:
${extractedText}

## KONFIGURASI KUIS:
- Jumlah soal: ${config.questionCount}
- Tingkat kesulitan: ${config.difficulty}
- Bahasa: Bahasa Indonesia
- Pilihan jawaban per soal: 4 pilihan (hanya 1 jawaban benar)

## PANDUAN TINGKAT KESULITAN:
- EASY: Fokus pada fakta langsung dari teks. Pertanyaan sederhana dan jelas.
- MEDIUM: Uji pemahaman konsep, sebab-akibat, dan hubungan antar ide dalam materi.
- HARD: Uji inferensi, aplikasi, dan sintesis multiple konsep dari materi.

## PERATURAN OUTPUT (STRICT JSON):
Kembalikan objek JSON dengan properti "questions" berisi array objek soal.
Setiap objek soal HARUS memiliki format:
{
  "question": "Teks pertanyaan dalam bahasa Indonesia",
  "options": ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
  "answer": 0, // Indeks 0-3 dari pilihan yang benar
  "explanation": "Penjelasan singkat mengapa pilihan ini benar"
}
`;
}

/**
 * Validates generated quiz output structure
 */
function validateQuizData(parsed, expectedCount) {
  if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error('AI output missing "questions" array');
  }

  for (let i = 0; i < parsed.questions.length; i++) {
    const q = parsed.questions[i];
    if (!q.question || typeof q.question !== 'string') {
      throw new Error(`Question at index ${i} missing question text`);
    }
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`Question at index ${i} must have exactly 4 options`);
    }
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) {
      throw new Error(`Question at index ${i} has invalid answer index (must be 0-3)`);
    }
  }
}

/**
 * Mock generator for offline/demo fallback
 */
function generateFallbackQuiz(extractedText, config) {
  console.log('ℹ️ Generating high-quality demo fallback quiz (Gemini API Key unconfigured)...');
  const count = parseInt(config.questionCount, 10) || 5;
  const questions = [];

  const sampleQuestions = [
    {
      question: "Apa fungsi utama dari produsen dalam sebuah rantai makanan ekosistem?",
      options: [
        "Mengurai sisa-sisa organisme mati menjadi hara",
        "Menghasilkan senyawa organik sendiri melalui proses fotosintesis",
        "Mewaspadai bahaya dari pemangsa tingkat tinggi",
        "Menyerap air tanah dan mengeluarkannya melalui evaporasi"
      ],
      answer: 1,
      explanation: "Produsen (seperti tumbuhan hijau) dapat memproduksi makanan sendiri melalui fotosintesis menggunakan energi matahari."
    },
    {
      question: "Mengapa pemahaman konsep lebih diutamakan daripada sekadar menghafal fakta?",
      options: [
        "Hafalan membutuhkan waktu analisis yang jauh lebih lama",
        "Pemahaman konsep memungkinkan transfer pengetahuan ke situasi baru",
        "Fakta selalu berubah dari waktu ke waktu tanpa ada kepastian",
        "Konsep tidak membutuhkan penyimpanan memori dalam otak"
      ],
      answer: 1,
      explanation: "Memahami konsep mendasar membantu siswa menerapkan logika dan menyelesaikan permasalahan baru secara fleksibel."
    },
    {
      question: "Apa dampak utama dari ketidakseimbangan populasi konsumen primer pada ekosistem?",
      options: [
        "Populasi produsen dan konsumen sekunder terganggu secara langsung",
        "Sinar matahari tidak lagi dapat diserap oleh tumbuhan",
        "Pengurai berhenti memproses sisa materi organik",
        "Suhu udara rata-rata ekosistem meningkat drastis"
      ],
      answer: 0,
      explanation: "Konsumen primer adalah penghubung utama antara produsen dan konsumen tingkat atas. Perubahan populasinya berdampak pada seluruh trofik."
    },
    {
      question: "Dalam konteks metode pembelajaran aktif, manakah aktivitas yang paling efektif meningkatkan pemahaman?",
      options: [
        "Mendengarkan ceramah secara pasif selama jam pelajaran",
        "Mencoba menjelaskan kembali materi dan menjawab soal-soal kuis",
        "Membaca ulang catatan materi hingga berkali-kali",
        "Menghafalkan istilah-istilah sulit secara terisolasi"
      ],
      answer: 1,
      explanation: "Active recall (menguji diri sendiri dengan kuis) terbukti secara saintifik meningkatkan retensi memori dan pemahaman terdalam."
    },
    {
      question: "Bagaimana cara terbaik mengidentifikasi ide utama dalam sebuah paragraf ilmiah?",
      options: [
        "Mencari kata sifat paling rumit di kalimat terakhir",
        "Menganalisis kalimat topik dan gagasan pendukung yang mengembangkannya",
        "Menghitung jumlah kata dalam setiap kalimat paragraf",
        "Menerjemahkan seluruh kata ke dalam bahasa asing"
      ],
      answer: 1,
      explanation: "Ide utama biasanya dinyatakan dalam kalimat topik dan didukung oleh rincian/bukti pada kalimat-kalimat berikutnya."
    },
    {
      question: "Apa keunggulan penggunaan format kuis interaktif berbasis AI?",
      options: [
        "Menghilangkan kebutuhan akan guru dan sekolah",
        "Personalisasi soal secara instan sesuai materi yang dipelajari",
        "Memaksa siswa belajar selama 24 jam penuh tanpa henti",
        "Menjamin nilai 100% pada semua ujian formal"
      ],
      answer: 1,
      explanation: "AI dapat mengekstrak poin penting dari dokumen apa pun dan mengonversinya menjadi kuis interaktif secara instan."
    },
    {
      question: "Manakah tindakan yang tepat ketika menemui soal kuis yang sulit?",
      options: [
        "Mengabaikannya dan tidak menyelesaikan kuis",
        "Menganalisis opsi jawaban dan membaca penjelasan setelah menjawab",
        "Tebak secara acak tanpa melihat pilihan jawaban",
        "Menyalahkan pembuat kuis"
      ],
      answer: 1,
      explanation: "Membaca penjelasan umpan balik (feedback explanation) membantu memperbaiki pemahaman yang keliru secara seketika."
    },
    {
      question: "Apa prinsip dasar yang membuat sistem evaluasi kuis menjadi efektif?",
      options: [
        "Memberikan umpan balik instan dan penjelasan yang solutif",
        "Membuat soal semenakutkan mungkin bagi peserta",
        "Menyembunyikan kunci jawaban selamanya",
        "Mengubah aturan kuis di tengah-tengah pengerjaan"
      ],
      answer: 0,
      explanation: "Umpan balik langsung memperkuat ingatan yang benar dan mengoreksi pemahaman yang salah dengan cepat."
    },
    {
      question: "Mengapa pembagian tingkat kesulitan (Easy, Medium, Hard) penting dalam kuis?",
      options: [
        "Untuk membedakan siswa yang pintar dan tidak pintar",
        "Memberikan tantangan bertahap sesuai tingkat penguasaan materi",
        "Membuat kuis tampak lebih panjang dan membosankan",
        "Menghemat penggunaan listrik server"
      ],
      answer: 1,
      explanation: "Progresi kesulitan secara bertahap menjaga motivasi pembelajar (Zone of Proximal Development)."
    },
    {
      question: "Dalam analisis teks dokumen, apa peran penting dari kesimpulan?",
      options: [
        "Menambahkan fakta-fakta baru yang belum pernah dibahas",
        "Merangkum temuan inti dan poin utama secara padat",
        "Menghapus seluruh bab sebelumnya",
        "Mengubah topik pembahasan menjadi materi lain"
      ],
      answer: 1,
      explanation: "Kesimpulan menyatukan seluruh argumen inti menjadi ringkasan yang mudah dipahami."
    },
    {
      question: "Apa manfaat utama dari penentuan batas waktu (timer) pada kuis?",
      options: [
        "Melatih fokus dan simulasi tekanan kondisi ujian nyata",
        "Membuat peserta kuis merasa panik berlebihan",
        "Mempercepat kerusakan layar smartphone",
        "Mengurangi jumlah soal yang harus dijawab"
      ],
      answer: 0,
      explanation: "Batas waktu melatih kecepatan berpikir logis dan manajemen waktu saat menghadapi ujian."
    },
    {
      question: "Manakah strategi yang efisien dalam mempelajari dokumen ilmiah yang panjang?",
      options: [
        "Membaca kata demi kata dari halaman pertama hingga terakhir tanpa jeda",
        "Melakukan skematisasi: baca judul, sub-judul, ringkasan, lalu uji dengan kuis",
        "Menyalin ulang seluruh isi dokumen secara manual di kertas",
        "Mengabaikan gambar dan tabel data"
      ],
      answer: 1,
      explanation: "Skimming dan active testing membantu memahami struktur besar materi dalam waktu jauh lebih singkat."
    },
    {
      question: "Apa kelebihan utama format file PDF dan DOCX sebagai materi pembelajaran?",
      options: [
        "Tidak dapat dibuka di perangkat mobile",
        "Merupakan standar penyimpanan dokumen terstruktur yang kaya teks",
        "Hanya berisi gambar tanpa ada teks",
        "Membutuhkan koneksi internet khusus untuk dibaca"
      ],
      answer: 1,
      explanation: "PDF dan DOCX adalah format dokumen standar yang paling umum digunakan untuk membagikan modul dan bahan ajar."
    },
    {
      question: "Bagaimana cara kerja ekstraksi teks dari dokumen digital?",
      options: [
        "Mengambil foto layar dan mengubahnya jadi video",
        "Membaca struktur data teks mentah dari file menggunakan parser library",
        "Menghubungi penulis asli dokumen melalui email",
        "Menebak isi dokumen berdasarkan nama filenya"
      ],
      answer: 1,
      explanation: "Document parser membaca stream data biner file dan mengekstrak karakter teks asli secara terprogram."
    },
    {
      question: "Apa tolok ukur keberhasilan belajar mandiri dengan kuis interaktif?",
      options: [
        "Peningkatan skor dari waktu ke waktu dan pemahaman penjelasan soal",
        "Jumlah dokumen yang berhasil diunggah tanpa pernah dikerjakan",
        "Kecepatan mengklik jawaban tanpa membaca soal",
        "Warna latar belakang aplikasi kuis"
      ],
      answer: 0,
      explanation: "Progres skor dan penguasaan materi melalui review penjelasan adalah tolok ukur utama kesuksesan belajar."
    }
  ];

  for (let i = 0; i < count; i++) {
    questions.push(sampleQuestions[i % sampleQuestions.length]);
  }

  return questions;
}

/**
 * Primary AI Generator function with Retry & Backoff logic
 */
async function generateQuiz(extractedText, config) {
  if (!genAI) {
    return generateFallbackQuiz(extractedText, config);
  }

  const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
      responseSchema: {
        type: "object",
        properties: {
          questions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                question: { type: "string", description: "Quiz question in Indonesian" },
                options: {
                  type: "array",
                  items: { type: "string" },
                  minItems: 4,
                  maxItems: 4,
                  description: "Four options"
                },
                answer: { type: "integer", minimum: 0, maximum: 3, description: "Zero-based correct index" },
                explanation: { type: "string", description: "Reason for correct answer" }
              },
              required: ["question", "options", "answer", "explanation"]
            }
          }
        },
        required: ["questions"]
      }
    }
  });

  const prompt = buildPrompt(extractedText, config);
  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`🤖 Requesting Gemini AI quiz generation (Attempt ${attempt}/${maxRetries})...`);
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();

      const parsed = JSON.parse(responseText);
      validateQuizData(parsed, config.questionCount);

      return parsed.questions;
    } catch (error) {
      console.error(`⚠️ Gemini AI Generation Attempt ${attempt} failed:`, error.message);
      if (attempt === maxRetries) {
        console.warn('⚠️ All Gemini retries failed. Falling back to demo quiz generator.');
        return generateFallbackQuiz(extractedText, config);
      }
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
}

module.exports = { generateQuiz, generateFallbackQuiz };
