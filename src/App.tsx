import React, { useState, useEffect } from 'react';
import { OutlineSubmission, StudentProfile } from './types';
import SyllabusTab from './components/SyllabusTab';
import AIOutlineHelper from './components/AIOutlineHelper';
import SequenceGame from './components/SequenceGame';
import PortfolioTab from './components/PortfolioTab';
import TeacherDashboard from './components/TeacherDashboard';
import { 
  BookOpen, Sparkles, Gamepad2, Award, Users, Compass, 
  HelpCircle, Lightbulb, CheckSquare, Heart, Settings,
  Key, ExternalLink, X, Cpu, Zap, Star, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- AI Model Configuration ---
const AI_MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash', desc: 'Nhanh & tiết kiệm, phù hợp sử dụng hàng ngày', emoji: '⚡', isDefault: true },
  { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro', desc: 'Chất lượng cao, phân tích sâu hơn', emoji: '🧠', isDefault: false },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', desc: 'Ổn định, dự phòng khi model mới quá tải', emoji: '🛡️', isDefault: false },
];

// Pre-seeded initial Student profile of Nguyễn Minh An
const INITIAL_STUDENT: StudentProfile = {
  id: 'student_an_5a22',
  name: 'Nguyễn Minh An',
  gradeClass: '5A22 (Vinschool)',
  avatar: '🎒',
  level: 'Master Outliner 🎖️',
  avgScore: 84,
  outlineCount: 4,
  progressScore: 23,
  timeline: [
    { month: 'Tháng 9', score: 65 },
    { month: 'Tháng 10', score: 72 },
    { month: 'Tháng 11', score: 79 },
    { month: 'Tháng 12', score: 84 }
  ],
  skillMap: {
    understand: 90,
    structure: 85,
    development: 75,
    creativity: 82,
    logic: 80
  },
  styleAttributes: {
    tag: 'Giàu cảm xúc & giác quan',
    description: 'Thích sử dụng phong cảnh làm chất xúc tác bộc lộ tâm tư tuổi học trò.',
    examples: [
      { before: 'Sân trường rất đông bạn.', after: 'Sân trường dạt dào nắng hồng, rộn rã những bước nhảy sặc sỡ rêu phong.' }
    ]
  },
  badges: [
    { id: 'obs', title: 'Người quan sát tinh tế', description: 'Có óc thám hiểm, miêu tả cảnh sắc sông nước có chiều sâu.', emoji: '🌳', unlocked: true },
    { id: 'nar', title: 'Người kể chuyện sáng tạo', description: 'Tư duy cốt truyện nhảy vọt, kết đoạn gieo tiếng cười.', emoji: '🦊', unlocked: true },
    { id: 'log', title: 'Nhà lập luận nhỏ tuổi', description: 'Viết bài nêu ý kiến lập luận sắc bén, luận điểm vững bền.', emoji: '⚖️', unlocked: false }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'helper' | 'game' | 'portfolio' | 'teacher'>('syllabus');
  
  // Custom saved outlines tracked in client app state
  const [customSavedOutlines, setCustomSavedOutlines] = useState<OutlineSubmission[]>([]);
  
  // Deep link states to jump from Syllabus topic cards directly into AI helper workspace
  const [selectionGenreId, setSelectionGenreId] = useState('ta-canh');
  const [selectionTopic, setSelectionTopic] = useState('');

  // API Key & Model management
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('vm5_api_key') || '');
  const [selectedModel, setSelectedModel] = useState(() => localStorage.getItem('vm5_model') || 'gemini-3-flash-preview');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [tempApiKey, setTempApiKey] = useState('');

  // Show modal on first load if no API key
  useEffect(() => {
    if (!apiKey) {
      setShowSettingsModal(true);
    }
  }, []);

  const handleSaveSettings = () => {
    if (tempApiKey.trim()) {
      setApiKey(tempApiKey.trim());
      localStorage.setItem('vm5_api_key', tempApiKey.trim());
    }
    localStorage.setItem('vm5_model', selectedModel);
    setShowSettingsModal(false);
  };

  const handleOpenSettings = () => {
    setTempApiKey(apiKey);
    setShowSettingsModal(true);
  };

  const handleStartWriting = (genreId: string, topic?: string) => {
    setSelectionGenreId(genreId);
    setSelectionTopic(topic || '');
    setActiveTab('helper');
  };

  const handleOutlineSaved = (newOutline: OutlineSubmission) => {
    setCustomSavedOutlines((prev) => [newOutline, ...prev]);
  };

  const tabs = [
    { id: 'syllabus' as const, label: '📚 Thư viện dạng bài', icon: BookOpen, color: 'text-amber-600' },
    { id: 'helper' as const, label: '💡 Dàn ý thông minh AI', icon: Sparkles, color: 'text-yellow-500' },
    { id: 'game' as const, label: '🎮 Trò chơi sắp đặt', icon: Gamepad2, color: 'text-emerald-500' },
    { id: 'portfolio' as const, label: '🏆 Portfolio Tiến Bộ', icon: Award, color: 'text-purple-500' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-body text-neutral-800 antialiased">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-50 w-full">
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 animate-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center space-x-3">
              <motion.div 
                className="w-12 h-12 rounded-2xl bg-white/90 flex items-center justify-center text-2xl shadow-lg select-none"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                📝
              </motion.div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-lg font-heading font-extrabold text-white tracking-tight drop-shadow-sm">VietMaster 5</h1>
                  <span className="hidden sm:inline-flex bg-white/25 backdrop-blur-sm text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-white/30">
                    Bản đồ ý tưởng lớp 5
                  </span>
                </div>
                <p className="text-[11px] text-white/80 font-medium mt-0.5 hidden sm:block">
                  Huấn luyện viên rèn luyện dàn ý thông minh & Đo lường sự tiến bộ ✨
                </p>
              </div>
            </div>

            {/* Right side: Student badge + Settings */}
            <div className="flex items-center space-x-3">
              {/* Student chip */}
              <div className="hidden sm:flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 py-1.5 px-3 rounded-xl">
                <span className="text-sm">🎒</span>
                <span className="text-xs font-bold text-white">{INITIAL_STUDENT.name}</span>
                <span className="h-3 w-px bg-white/30" />
                <span className="text-[10px] font-bold text-yellow-100 bg-yellow-500/30 py-0.5 px-1.5 rounded-md">🎖️ Master</span>
              </div>

              {/* Settings Button - Always visible with red warning */}
              <button
                onClick={handleOpenSettings}
                className="relative flex items-center space-x-1.5 bg-white/90 hover:bg-white text-neutral-700 hover:text-neutral-900 py-2 px-3 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer group"
              >
                <Settings className="w-4 h-4 text-amber-600 group-hover:animate-spin" style={{ animationDuration: '2s' }} />
                <span className="hidden sm:inline">API Key</span>
                {!apiKey && (
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-red-500 animate-pulse-soft">
                    Lấy API key để sử dụng app
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white/80 backdrop-blur-md border-b border-amber-100/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-1 py-2.5 overflow-x-auto no-scrollbar scroll-smooth">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`px-4 py-2.5 text-xs font-bold rounded-xl flex items-center space-x-2 transition-all cursor-pointer select-none whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 border border-amber-200/80 shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50/80 border border-transparent'
                    }`}
                  >
                    <tab.icon className={`w-4 h-4 ${isActive ? tab.color : ''}`} />
                    <span>{tab.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="tab-dot"
                        className="w-1.5 h-1.5 rounded-full bg-amber-400"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.button>
                );
              })}

              {/* Separator */}
              <span className="w-px bg-neutral-200/80 self-stretch my-1.5 mx-1" />

              {/* Teacher tab - separated */}
              <motion.button
                onClick={() => setActiveTab('teacher')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl flex items-center space-x-2 transition-all cursor-pointer select-none whitespace-nowrap ${
                  activeTab === 'teacher'
                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-900 border border-blue-200/80 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50/80 border border-transparent'
                }`}
              >
                <Users className={`w-4 h-4 ${activeTab === 'teacher' ? 'text-blue-600' : ''}`} />
                <span>👩🏫 Chế độ Giáo viên</span>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* ===== HERO WELCOME BANNER ===== */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50/80 via-white/50 to-rose-50/30" />
        <div className="absolute top-2 right-10 text-4xl opacity-10 animate-float-slow select-none">🌻</div>
        <div className="absolute bottom-1 left-16 text-3xl opacity-10 animate-float select-none" style={{ animationDelay: '1s' }}>🌿</div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start space-x-2.5">
            <Compass className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div className="space-y-0.5">
              <h3 className="text-xs font-heading font-bold text-neutral-800 uppercase tracking-wider">Hành trình hôm nay của em:</h3>
              <p className="text-[11px] text-neutral-500 leading-relaxed max-w-2xl">
                Học sinh lớp 5 cùng huấn luyện viên thông thái rèn luyện viết văn. Nhận diện yêu cầu đề bài chuẩn, phác thảo dàn bài Lần 1 và làm theo tư vấn nhiệm vụ nâng cấp từ AI để gặt hái +X điểm thăng hạng ở Lần 2! 🚀
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 shrink-0 self-start sm:self-center">
            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center">
              <CheckSquare className="w-3.5 h-3.5 mr-1" />
              <span>{apiKey ? 'AI Engine sẵn sàng ✓' : 'Offline simulated mode'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'syllabus' && (
            <motion.div
              key="syllabus-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SyllabusTab onStartWriting={handleStartWriting} />
            </motion.div>
          )}

          {activeTab === 'helper' && (
            <motion.div
              key="helper-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <AIOutlineHelper 
                initialGenreId={selectionGenreId} 
                initialTopic={selectionTopic}
                onOutlineSaved={handleOutlineSaved}
              />
            </motion.div>
          )}

          {activeTab === 'game' && (
            <motion.div
              key="game-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SequenceGame />
            </motion.div>
          )}

          {activeTab === 'portfolio' && (
            <motion.div
              key="portfolio-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <PortfolioTab 
                studentProfile={INITIAL_STUDENT} 
                customSavedOutlines={customSavedOutlines} 
              />
            </motion.div>
          )}

          {activeTab === 'teacher' && (
            <motion.div
              key="teacher-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <TeacherDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="relative bg-gradient-to-r from-amber-50 via-white to-rose-50 border-t border-amber-100/50 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📝</span>
              <div>
                <p className="text-xs font-heading font-bold text-neutral-700 uppercase tracking-wider">VietMaster 5 • Bản Đồ Ý Tưởng Sư Phạm</p>
                <p className="text-[10px] text-neutral-400 font-medium mt-0.5">
                  Tiếng Việt Lớp 5 • Hỗ trợ bởi Gemini AI
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-[10px] text-neutral-400 font-medium">
              <span className="flex items-center space-x-1">
                <Shield className="w-3 h-3" />
                <span>Môi trường an toàn học tập</span>
              </span>
              <span className="flex items-center space-x-1">
                <Heart className="w-3 h-3 text-rose-300" />
                <span>Made with love for Vietnamese students</span>
              </span>
            </div>
          </div>
        </div>
        {/* Decorative floating elements */}
        <div className="absolute top-3 right-20 text-lg opacity-[0.06] animate-float select-none">🌸</div>
        <div className="absolute bottom-3 left-24 text-lg opacity-[0.06] animate-float-slow select-none">🍃</div>
      </footer>

      {/* ===== API KEY & MODEL SETTINGS MODAL ===== */}
      <AnimatePresence>
        {showSettingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay"
            onClick={(e) => { if (apiKey && e.target === e.currentTarget) setShowSettingsModal(false); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 p-6 text-white relative">
                <div className="absolute top-3 right-3 text-3xl opacity-20 animate-float select-none">🔑</div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Key className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-heading font-extrabold">Thiết lập Model & API Key</h2>
                    <p className="text-xs text-white/80 mt-0.5">Cấu hình trước khi sử dụng VietMaster 5</p>
                  </div>
                </div>
                {apiKey && (
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition cursor-pointer"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                )}
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Model Selection Cards */}
                <div className="space-y-3">
                  <label className="text-xs font-heading font-bold text-neutral-700 uppercase tracking-wider flex items-center space-x-1.5">
                    <Cpu className="w-4 h-4 text-amber-500" />
                    <span>Chọn Model AI</span>
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {AI_MODELS.map((model) => {
                      const isSelected = selectedModel === model.id;
                      return (
                        <button
                          key={model.id}
                          onClick={() => setSelectedModel(model.id)}
                          className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-amber-400 bg-amber-50/50 shadow-sm ring-1 ring-amber-200'
                              : 'border-neutral-100 hover:border-neutral-200 hover:bg-neutral-50/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <span className="text-xl">{model.emoji}</span>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm font-bold text-neutral-800">{model.name}</span>
                                  {model.isDefault && (
                                    <span className="text-[9px] font-bold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full uppercase">Mặc định</span>
                                  )}
                                </div>
                                <p className="text-[11px] text-neutral-500 mt-0.5">{model.desc}</p>
                              </div>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                              isSelected ? 'border-amber-400 bg-amber-400' : 'border-neutral-300'
                            }`}>
                              {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* API Key Input */}
                <div className="space-y-3">
                  <label className="text-xs font-heading font-bold text-neutral-700 uppercase tracking-wider flex items-center space-x-1.5">
                    <Key className="w-4 h-4 text-amber-500" />
                    <span>API Key Gemini</span>
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Dán API key của bạn vào đây..."
                      value={tempApiKey}
                      onChange={(e) => setTempApiKey(e.target.value)}
                      className="w-full py-3 px-4 pr-10 text-sm font-medium text-neutral-800 placeholder-neutral-400 bg-neutral-50 rounded-xl border-2 border-neutral-100 focus:border-amber-400 focus:bg-white focus:outline-none transition"
                    />
                    <Zap className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-300" />
                  </div>
                  <a
                    href="https://aistudio.google.com/api-keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-amber-600 hover:text-amber-700 font-semibold transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Lấy API key miễn phí tại Google AI Studio →</span>
                  </a>
                  {!apiKey && (
                    <p className="text-[11px] text-red-500 font-semibold flex items-center space-x-1">
                      <span>⚠️</span>
                      <span>Bạn cần nhập API key để sử dụng tính năng AI. Không có key, app sẽ chạy chế độ mô phỏng offline.</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 pb-6 flex items-center justify-between">
                {apiKey && (
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="px-4 py-2 text-xs text-neutral-500 hover:text-neutral-700 font-semibold transition cursor-pointer"
                  >
                    Hủy bỏ
                  </button>
                )}
                <button
                  onClick={handleSaveSettings}
                  className="ml-auto px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-xl text-sm transition shadow-md hover:shadow-lg cursor-pointer flex items-center space-x-2"
                >
                  <Star className="w-4 h-4" />
                  <span>{apiKey ? 'Lưu cấu hình' : 'Bắt đầu sử dụng VietMaster 5'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
