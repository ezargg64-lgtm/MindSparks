import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUploader from '../components/upload/FileUploader';
import UploadConfig from '../components/upload/UploadConfig';
import { uploadDocumentOrText } from '../services/api';
import { Sparkles, ArrowRight, Loader2, Zap, Shield, FileText } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedSample, setSelectedSample] = useState(null);
  const [questionCount, setQuestionCount] = useState(5);
  const [difficulty, setDifficulty] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('Mengekstrak konsep utama materi...');
  const [error, setError] = useState(null);

  const handleGenerateQuiz = async () => {
    if (!selectedFile && !selectedSample) {
      setError('Silakan upload file dokumen (PDF/DOCX/TXT) atau pilih salah satu topik contoh.');
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStage('Mengekstrak & membersihkan teks dokumen...');

    try {
      let payload;

      if (selectedSample) {
        payload = {
          rawText: selectedSample.text,
          sampleTitle: selectedSample.title,
          questionCount,
          difficulty,
        };
      } else {
        const formData = new FormData();
        formData.append('file', selectedFile);
        formData.append('questionCount', questionCount);
        formData.append('difficulty', difficulty);
        payload = formData;
      }

      // Micro-copy status transitions
      setTimeout(() => setLoadingStage('Menghubungi Gemini AI...'), 1200);
      setTimeout(() => setLoadingStage('Menyusun pertanyaan & pilihan jawaban...'), 2800);
      setTimeout(() => setLoadingStage('Finalisasi penjelasan kuis...'), 4500);

      const response = await uploadDocumentOrText(payload);

      if (response.success && response.quizId) {
        navigate(`/quiz/${response.quizId}`);
      } else {
        setError(response.error || 'Gagal membuat kuis.');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Terjadi kesalahan saat memproses dokumen.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 py-4">
      {/* Hero Header Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d7ffb8] border-2 border-[#58cc02] text-[#46a302] text-xs font-extrabold shadow-sm">
          <Sparkles className="w-4 h-4 fill-current text-[#58cc02]" />
          <span className="uppercase tracking-wider">Solusi Kuis AI 100% Gratis</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#4b4b4b] leading-tight">
          Ubah Dokumen Menjadi{' '}
          <span className="text-[#58cc02] underline decoration-wavy decoration-[#58cc02]/40">
            Kuis Interaktif
          </span>{' '}
          Dalam Hitungan Detik
        </h1>

        <p className="text-[#777777] text-base sm:text-lg font-bold max-w-2xl mx-auto leading-relaxed">
          Upload materi PDF, DOCX, atau TXT milikmu, dan biarkan Gemini AI mengekstrak pertanyaan pilihan ganda berkualitas tinggi beserta penjelasannya secara otomatis.
        </p>
      </div>

      {/* Main Upload Card */}
      <div className="card-duo p-6 sm:p-10 space-y-8 bg-white shadow-sm">
        <FileUploader
          selectedFile={selectedFile}
          setSelectedFile={setSelectedFile}
          selectedSample={selectedSample}
          setSelectedSample={setSelectedSample}
        />

        <UploadConfig
          questionCount={questionCount}
          setQuestionCount={setQuestionCount}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
        />

        {error && (
          <div className="p-4 rounded-2xl bg-[#ffdfe0] border-2 border-[#ff4b4b] text-[#ea2b2b] text-sm font-bold text-center">
            {error}
          </div>
        )}

        {/* Generate Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleGenerateQuiz}
            disabled={loading || (!selectedFile && !selectedSample)}
            className={`w-full py-4 px-6 rounded-2xl font-black text-lg uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-150 ${
              loading || (!selectedFile && !selectedSample)
                ? 'bg-[#e5e5e5] text-[#afafaf] border-b-4 border-[#d1d1d1] cursor-not-allowed'
                : 'btn-duo-primary text-white shadow-md'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin text-white" />
                <span>{loadingStage}</span>
              </>
            ) : (
              <>
                <Zap className="w-6 h-6 fill-current text-amber-300" />
                <span>Generate Kuis Sekarang</span>
                <ArrowRight className="w-6 h-6" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="card-duo p-6 space-y-2.5">
          <div className="w-12 h-12 rounded-2xl bg-[#ddf4ff] text-[#1cb0f6] border-2 border-[#1cb0f6] flex items-center justify-center font-extrabold">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <h3 className="font-extrabold text-[#4b4b4b] text-lg">Proses Instan & Otomatis</h3>
          <p className="text-[#777777] text-xs font-semibold leading-relaxed">
            Tidak perlu mengetik soal manual. AI membaca dan menyusun 5-15 soal pilihan ganda secara seketika.
          </p>
        </div>

        <div className="card-duo p-6 space-y-2.5">
          <div className="w-12 h-12 rounded-2xl bg-[#d7ffb8] text-[#58cc02] border-2 border-[#58cc02] flex items-center justify-center font-extrabold">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-[#4b4b4b] text-lg">Tanpa Simpan File Permanen</h3>
          <p className="text-[#777777] text-xs font-semibold leading-relaxed">
            Dokumen diekstrak 100% di memori RAM dan langsung dihapus. Privasi file Anda terjamin aman.
          </p>
        </div>

        <div className="card-duo p-6 space-y-2.5">
          <div className="w-12 h-12 rounded-2xl bg-[#fff4d0] text-[#ffc800] border-2 border-[#ffc800] flex items-center justify-center font-extrabold">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-[#4b4b4b] text-lg">Gamifikasi & Timer</h3>
          <p className="text-[#777777] text-xs font-semibold leading-relaxed">
            Dilengkapi timer 30s per soal, animasi umpan balik warna (hijau/merah), dan review penjelasan lengkap.
          </p>
        </div>
      </div>
    </div>
  );
}
