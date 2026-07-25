import React, { useState, useRef } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, Sparkles, Globe, Code } from 'lucide-react';

const SAMPLE_TOPICS = [
  {
    id: 'astrophysics',
    title: 'Pengantar Astrofisika & Tata Surya',
    badge: 'Sains & Fisika',
    icon: Sparkles,
    badgeBg: 'bg-[#fff4d0] text-[#e5b200] border-[#ffc800]',
    text: `Astrofisika adalah cabang astronomi yang menerapkan hukum-hukum fisika dan kimia untuk menjelaskan kelahiran, kehidupan, dan kematian bintang, planet, galaksi, nebulase, serta benda-benda langit lainnya di alam semesta. 

Tata Surya kita terdiri dari Matahari sebagai bintang pusat dan objek-objek yang terikat oleh gaya gravitasinya: 8 planet utama (Merkurius, Venus, Bumi, Mars, Yupiter, Saturnus, Uranus, dan Neptunus), planet kerdil seperti Pluto, puluhan satelit alami, serta miliaran meteoroid, asteroid, dan komet.

Matahari mencakup 99,86% dari seluruh massa Tata Surya. Energi radiasi matahari dihasilkan melalui reaksi fusi nuklir hidrogen menjadi helium di intinya yang memiliki suhu mencapai 15 juta derajat Celsius. Planet terdekat, Merkurius, mengalami fluktuasi suhu paling ekstrem karena tidak memiliki atmosfer tebal. Sementara Venus adalah planet terpanas karena efek rumah kaca tingkat tinggi yang terperangkap oleh atmosfer karbon dioksida tebalnya.`
  },
  {
    id: 'ww2',
    title: 'Ringkasan Sejarah Perang Dunia II',
    badge: 'Sejarah Dunia',
    icon: Globe,
    badgeBg: 'bg-[#ddf4ff] text-[#1899d6] border-[#1cb0f6]',
    text: `Perang Dunia II adalah konflik global yang berlangsung dari tahun 1939 hingga 1945. Perang ini melibatkan sebagian besar negara di dunia—termasuk semua kekuatan besar—yang akhirnya membentuk dua aliansi militer yang saling berlawanan: Sekutu (Allies) dan Poros (Axis).

Secara umum disepakati bahwa perang dimulai pada 1 September 1939 ketika Jerman Nazi di bawah kepemimpinan Adolf Hitler menginvasi Polandia, yang memicu Deklarasi Perang dari Britania Raya dan Prancis. Di Asia, Perang Sino-Jepang Kedua telah meletus sejak 1937.

Titik balik perang di Eropa terjadi pada Pertempuran Stalingrad (1942-1943) di mana tentara Uni Soviet menghentikan laju Jerman, serta pendaratan D-Day di Normandia pada 6 Juni 1944. Perang berujung pada penyerahan tanpa syarat Jerman pada Mei 1945 dan Jepang pada Agustus 1945 setelah dijatuhkannya bom atom di Hiroshima dan Nagasaki.`
  },
  {
    id: 'javascript',
    title: 'Dasar Pemrograman JavaScript Modern',
    badge: 'Teknologi & Coding',
    icon: Code,
    badgeBg: 'bg-[#d7ffb8] text-[#46a302] border-[#58cc02]',
    text: `JavaScript adalah bahasa pemrograman tingkat tinggi, dinamis, dan multi-paradigma yang menjadi fondasi utama pengembangan web modern. Bersama HTML dan CSS, JavaScript adalah salah satu dari tiga teknologi inti World Wide Web.

ECMAScript (ES6) membawa revolusi besar dalam JavaScript pada tahun 2015 dengan memperkenalkan fitur-fitur seperti variabel const dan let (menggantikan var yang berlingkup fungsi), Arrow Functions (=>), Template Literals, Promises, Async/Await untuk menangani operasi asinkron, serta sintaksis Destructuring dan Spread Operator.

JavaScript dieksekusi secara asinkron menggunakan mekanisme Event Loop tunggal (Single-Threaded Event Loop). Hal ini memungkinkan aplikasi web menangani I/O, respons jaringan, dan interaksi pengguna tanpa membekukan antarmuka pengguna (Non-Blocking I/O).`
  }
];

export default function FileUploader({ selectedFile, setSelectedFile, selectedSample, setSelectedSample }) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const validateAndSetFile = (file) => {
    setErrorMsg('');
    if (!file) return;

    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    const ext = file.name.toLowerCase().split('.').pop();
    const isAllowedExt = ['pdf', 'docx', 'txt'].includes(ext);

    if (!allowedTypes.includes(file.type) && !isAllowedExt) {
      setErrorMsg('Format file tidak didukung. Harap upload file PDF, DOCX, atau TXT.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Ukuran file terlalu besar. Maksimal 10MB.');
      return;
    }

    setSelectedFile(file);
    setSelectedSample(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleSampleClick = (sample) => {
    setSelectedSample(sample);
    setSelectedFile(null);
    setErrorMsg('');
  };

  return (
    <div className="space-y-6">
      {/* Dropzone Container */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragging
            ? 'border-[#1cb0f6] bg-[#ddf4ff] scale-[1.01]'
            : selectedFile
            ? 'border-[#58cc02] bg-[#d7ffb8]/40 border-b-4'
            : 'border-[#afafaf] bg-[#ffffff] hover:border-[#1cb0f6] hover:bg-[#f7f7f7]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && validateAndSetFile(e.target.files[0])}
        />

        {selectedFile ? (
          <div className="flex flex-col items-center gap-3 py-2">
            <div className="w-14 h-14 rounded-2xl bg-[#58cc02] text-white flex items-center justify-center border-b-4 border-[#46a302]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-extrabold text-[#4b4b4b] text-lg">{selectedFile.name}</h4>
              <p className="text-xs font-bold text-[#777777] mt-0.5">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Dokumen Siap Diproses
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFile(null);
              }}
              className="text-xs text-[#ff4b4b] hover:underline font-bold mt-1"
            >
              Ganti File
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="w-16 h-16 rounded-3xl bg-[#1cb0f6] text-white border-b-4 border-[#1899d6] flex items-center justify-center shadow-sm">
              <UploadCloud className="w-8 h-8 animate-bounce-subtle" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#4b4b4b]">
                Drag & Drop dokumen materi di sini
              </h3>
              <p className="text-sm font-bold text-[#777777] mt-1">
                atau klik untuk memilih file dari komputer Anda (PDF, DOCX, TXT max 10MB)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-[#f7f7f7] text-[#4b4b4b] border-2 border-[#e5e5e5]">
                PDF
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-[#f7f7f7] text-[#4b4b4b] border-2 border-[#e5e5e5]">
                DOCX
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-[#f7f7f7] text-[#4b4b4b] border-2 border-[#e5e5e5]">
                TXT
              </span>
            </div>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 text-[#ff4b4b] bg-[#ffdfe0] border-2 border-[#ff4b4b] px-4 py-3 rounded-2xl text-sm font-bold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Preset Sample Topics Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#777777] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#58cc02]" />
            Coba Instan dengan Topik Contoh (1-Click Demo)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {SAMPLE_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const isSelected = selectedSample?.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSampleClick(topic)}
                className={`p-4 rounded-3xl text-left border-2 transition-all duration-150 flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#ddf4ff] border-[#1cb0f6] border-b-4 border-b-[#1899d6] text-[#4b4b4b] shadow-sm'
                    : 'bg-white hover:bg-[#f7f7f7] border-[#e5e5e5] border-b-4 border-b-[#e5e5e5] text-[#4b4b4b]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-[11px] font-extrabold px-3 py-0.5 rounded-xl border ${topic.badgeBg}`}>
                    {topic.badge}
                  </span>
                  <Icon className="w-4 h-4 text-[#1cb0f6]" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-[#4b4b4b]">{topic.title}</h4>
                  <p className="text-xs text-[#777777] font-semibold line-clamp-2 mt-1">
                    {topic.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export { SAMPLE_TOPICS };
