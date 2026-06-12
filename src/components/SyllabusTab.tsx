import React, { useState } from 'react';
import { SYLLABUS_DATA, VOCABULARY_BANK } from '../data/syllabus';
import { BookOpen, CheckCircle, AlertTriangle, Lightbulb, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SyllabusTabProps {
  onStartWriting: (genreId: string, topic?: string) => void;
}

export default function SyllabusTab({ onStartWriting }: SyllabusTabProps) {
  const [selectedGenre, setSelectedGenre] = useState(SYLLABUS_DATA[0]);
  const [copiedWord, setCopiedWord] = useState<string | null>(null);

  const handleCopy = (word: string) => {
    navigator.clipboard.writeText(word);
    setCopiedWord(word);
    setTimeout(() => setCopiedWord(null), 2000);
  };

  const vocabData = VOCABULARY_BANK[selectedGenre.id as keyof typeof VOCABULARY_BANK];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-1 md:p-4">
      {/* Sidebar: Genre selection */}
      <div className="lg:col-span-1 space-y-3">
        <h3 className="text-sm font-semibold tracking-wide text-neutral-500 uppercase px-2 mb-2">Thư viện dạng bài</h3>
        <div className="space-y-1">
          {SYLLABUS_DATA.map((genre) => {
            const isSelected = selectedGenre.id === genre.id;
            return (
              <button
                key={genre.id}
                id={`genre-btn-${genre.id}`}
                onClick={() => setSelectedGenre(genre)}
                className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 border flex items-center space-x-3 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 border-amber-200/80 shadow-sm font-semibold ring-1 ring-amber-200/50'
                    : 'bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-100 hover:border-neutral-200'
                }`}
              >
                <span className="text-xl">{genre.emoji}</span>
                <span className="text-[14px] leading-tight flex-1">{genre.title}</span>
              </button>
            );
          })}
        </div>

        {/* Quick launch into practice */}
        <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100/50 space-y-3">
          <div className="flex items-center space-x-2 text-amber-800">
            <Lightbulb className="w-5 h-5 text-amber-600" />
            <h4 className="font-semibold text-xs text-amber-900">Em muốn viết dạng này?</h4>
          </div>
          <p className="text-[11px] text-amber-800/80 leading-relaxed">
            Học tập dàn ý chuẩn rồi thực hành ngay với sự trợ giúp từ huấn luyện viên AI thông thái lớp 5!
          </p>
          <button
            id="start-writing-btn"
            onClick={() => onStartWriting(selectedGenre.id)}
            className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-xl text-xs transition shadow-md hover:shadow-lg cursor-pointer"
          >
            Lên đường lập dàn ý ngay 🚀
          </button>
        </div>
      </div>

      {/* Content pane */}
      <div className="lg:col-span-3 space-y-6">
        {/* Header summary of selected genre */}
        <motion.div
          key={selectedGenre.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl border border-amber-100/50 shadow-sm space-y-3"
        >
          <div className="flex items-center space-x-3 text-neutral-900">
            <span className="text-3xl">{selectedGenre.emoji}</span>
            <div>
              <h2 className="text-xl font-bold font-sans tracking-tight text-neutral-800">{selectedGenre.title}</h2>
              <p className="text-xs text-neutral-500 mt-0.5">Tiếng Việt lớp 5 • Bản thiết kế ý tưởng viết văn</p>
            </div>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed max-w-3xl">
            {selectedGenre.description}
          </p>
        </motion.div>

        {/* Custom Bento Layout for Template & Vocabulary */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Template Details (3 columns) */}
          <div className="md:col-span-3 space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-amber-100/30 shadow-sm space-y-5">
              <div className="flex items-center space-x-2 border-b border-neutral-100 pb-3">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-sm text-neutral-800 uppercase tracking-wider">Cấu trúc dàn ý chuẩn lớp 5</h3>
              </div>

              {/* Mở bài */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Mở bài</span>
                  <span className="text-xs text-neutral-400 font-mono">(Giới thiệu & khơi gợi)</span>
                </div>
                <ul className="pl-4 border-l-2 border-blue-200 space-y-1.5 text-xs text-neutral-600">
                  {selectedGenre.template.mobi.map((item, idx) => (
                    <li key={idx} className="list-disc ml-2">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Thân bài */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center space-x-2">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Thân bài</span>
                  <span className="text-xs text-neutral-400 font-mono">(Trình tự & miêu tả sâu)</span>
                </div>
                <ul className="pl-4 border-l-2 border-emerald-200 space-y-1.5 text-xs text-neutral-600">
                  {selectedGenre.template.thanbi.map((item, idx) => (
                    <li key={idx} className="list-none flex items-start">
                      <span className="text-emerald-500 font-semibold mr-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kết bài */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center space-x-2">
                  <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Kết bài</span>
                  <span className="text-xs text-neutral-400 font-mono">(Đọng lại xúc cảm)</span>
                </div>
                <ul className="pl-4 border-l-2 border-purple-200 space-y-1.5 text-xs text-neutral-600">
                  {selectedGenre.template.ketbi.map((item, idx) => (
                    <li key={idx} className="list-disc ml-2">{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AI Rules & Cautions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-50/40 border border-emerald-100 p-5 rounded-2xl space-y-3">
                <div className="flex items-center space-x-2 text-emerald-800">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-bold text-xs uppercase tracking-wide">Điều AI khuyến khích ✔</h4>
                </div>
                <ul className="space-y-2 text-[11px] text-emerald-900/90 leading-relaxed">
                  {selectedGenre.aiRules.mustHave.map((rule, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-emerald-500 mr-2">✔</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-50/40 border border-rose-100 p-5 rounded-2xl space-y-3">
                <div className="flex items-center space-x-2 text-rose-800">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                  <h4 className="font-bold text-xs uppercase tracking-wide">Lỗi cần tuyệt đối tránh ✘</h4>
                </div>
                <ul className="space-y-2 text-[11px] text-rose-900/90 leading-relaxed">
                  {selectedGenre.aiRules.shouldAvoid.map((rule, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-rose-500 mr-2">✘</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Suggested Topics & Word Bank (2 columns) */}
          <div className="md:col-span-2 space-y-6">
            {/* Đề tài lớp 5 gợi ý */}
            <div className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-amber-100/30 shadow-sm space-y-3">
              <h4 className="font-bold text-xs text-neutral-800 uppercase tracking-widest border-b border-neutral-100 pb-2">🎯 Đề tài luyện tập gợi ý</h4>
              <div className="space-y-2">
                {selectedGenre.topics.map((topic, id) => (
                  <div
                    key={id}
                    onClick={() => onStartWriting(selectedGenre.id, topic)}
                    className="p-2.5 rounded-xl text-neutral-700 bg-neutral-50/80 hover:bg-gradient-to-r hover:from-amber-50/80 hover:to-orange-50/50 hover:text-amber-900 border border-transparent hover:border-amber-200/60 text-xs transition cursor-pointer flex items-start space-x-2 card-hover"
                  >
                    <span className="text-amber-500 font-semibold">•</span>
                    <span className="flex-1 leading-snug">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Word bank: copyable vocabulary helper */}
            {vocabData && (
              <div className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-amber-100/30 shadow-sm space-y-4">
                <h4 className="font-bold text-xs text-neutral-800 uppercase tracking-widest border-b border-neutral-100 pb-2">🌿 Kho từ vựng đắt giá</h4>
                <div className="space-y-3">
                  {vocabData.categories.map((cat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{cat.name}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.words.map((word) => {
                          const isCopied = copiedWord === word;
                          return (
                            <button
                              key={word}
                              onClick={() => handleCopy(word)}
                              className={`px-2.5 py-1 text-xs rounded-lg border flex items-center space-x-1 cursor-pointer transition-all duration-200 ${
                                isCopied
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                  : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-100 hover:border-neutral-200 active:scale-95'
                              }`}
                            >
                              <span>{word}</span>
                              {isCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-neutral-400 opacity-60" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
