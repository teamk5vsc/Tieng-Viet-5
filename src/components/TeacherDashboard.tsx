import React, { useState } from 'react';
import { SYLLABUS_DATA } from '../data/syllabus';
import { 
  Users, Award, AlertTriangle, CheckCircle, BarChart, 
  BookOpen, ChevronRight, Star, HelpCircle, FileText, Printer, Mail
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Seeding classroom roster
interface StudentRow {
  name: string;
  avgScore: number;
  strongSkill: string;
  weakSkill: string;
  avatar: string;
  count: number;
}

const ROSTER_MOCK: StudentRow[] = [
  { name: 'Nguyễn Minh An', avgScore: 84, strongSkill: 'Bày tỏ cảm xúc sắc sảo', weakSkill: 'Hành văn mạch lạc, từ nối', avatar: '🎒', count: 4 },
  { name: 'Trần Như Bình', avgScore: 76, strongSkill: 'Bố cục 3 phần vững vừng', weakSkill: 'Dàn ý sơ sài, thiếu chi tiết', avatar: '⚽', count: 2 },
  { name: 'Lê Bá Minh', avgScore: 82, strongSkill: 'Kể chuyện đột phá phiêu lưu', weakSkill: 'Nhịp kể nhanh, thiếu cao trào', avatar: '🎨', count: 3 },
  { name: 'Phạm Ngọc Anh', avgScore: 89, strongSkill: 'Tả cảnh giàu tính giác quan', weakSkill: 'Nêu ý kiến còn ba phải', avatar: '🌸', count: 5 },
  { name: 'Hoàng Vũ Lâm', avgScore: 68, strongSkill: 'Văn phong giản dị ngoan ngoãn', weakSkill: 'Lạc đề, sơ sài ý tưởng', avatar: '🤖', count: 2 },
];

export default function TeacherDashboard() {
  const [selectedStudent, setSelectedStudent] = useState<StudentRow | null>(ROSTER_MOCK[0]);
  const [reportSuccessMsg, setReportSuccessMsg] = useState<string | null>(null);

  const handleSendToParent = (name: string) => {
    setReportSuccessMsg(`Đã tự động đóng gói và gửi thư điện tử báo cáo năng lực lập dàn ý của em ${name} tới phụ huynh thành công!`);
    setTimeout(() => setReportSuccessMsg(null), 5000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-1 md:p-4">
      {/* Sidebar: Class performance summaries (1 Column) */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-blue-100/30 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-neutral-800 border-b border-neutral-100 pb-3">
            <Users className="w-5 h-5 text-amber-600" />
            <h3 className="font-extrabold text-sm uppercase tracking-wide">Lớp 5A22 Sư Phạm</h3>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
              <span className="text-xs text-neutral-500 font-semibold">Tổng số học sinh:</span>
              <span className="text-sm font-black text-neutral-800">28 em</span>
            </div>
            
            <div className="flex justify-between items-center bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
              <span className="text-xs text-neutral-500 font-semibold">Điểm TB học lớp:</span>
              <span className="text-sm font-black text-amber-700">82.4 / 100đ</span>
            </div>

            <div className="flex justify-between items-center bg-neutral-50 p-2.5 rounded-xl border border-neutral-100">
              <span className="text-xs text-neutral-500 font-semibold">Tỉ lệ sửa bài (Lần 2):</span>
              <span className="text-sm font-black text-emerald-600">92% đạt chuẩn</span>
            </div>
          </div>
        </div>

        {/* AI Weak Skills Diagnosis (Lớp yếu kĩ năng nào) */}
        <div className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-blue-100/30 shadow-sm space-y-4">
          <h4 className="font-extrabold text-xs text-neutral-800 uppercase tracking-widest border-b border-rose-100 pb-2 flex items-center space-x-1 text-rose-800">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <span>Kỹ Năng Lớp Cần Rèn Thêm</span>
          </h4>

          <div className="space-y-3 text-xs leading-relaxed">
            <div className="p-3 bg-rose-50/40 rounded-xl border border-rose-100 space-y-1">
              <div className="flex justify-between text-neutral-800 font-bold">
                <span>1. Đoạn Thân miêu tả chi tiết:</span>
                <span className="text-rose-600">73% tỉ lệ đạt</span>
              </div>
              <p className="text-[10px] text-neutral-500">
                <strong>Nhận định AI:</strong> Sơ duyệt 15 bài gần đây, phần lớn học sinh vẫn viết vắn tắt như lịch trình, thiếu tính từ màu sắc rực rỡ và liên tưởng giác quan.
              </p>
              <div className="text-[9px] bg-white p-1.5 rounded border border-rose-100 text-rose-800 mt-1 font-semibold">
                💡 Định hướng lớp: Dùng Thư viện từ vựng Văn tả cảnh làm giàu vốn từ.
              </div>
            </div>

            <div className="p-3 bg-rose-50/40 rounded-xl border border-rose-100 space-y-1">
              <div className="flex justify-between text-neutral-800 font-bold">
                <span>2. Bày tỏ cảm xúc tự thân:</span>
                <span className="text-rose-600">68% tỉ lệ đạt</span>
              </div>
              <p className="text-[10px] text-neutral-500">
                <strong>Nhận định AI:</strong> Đoạn Kết bài cảm xúc của học sinh thường ngắn ngủn chỉ "em rất yêu quê/trường". Thiếu mở rộng bài học hay hành động gìn giữ.
              </p>
              <div className="text-[9px] bg-white p-1.5 rounded border border-rose-100 text-rose-800 mt-1 font-semibold">
                💡 Định hướng lớp: Luyện tập Phiếu tự ngẫm 3 câu hỏi Vinschool.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Center columns: Class Roster Table & Selected student feedback letters */}
      <div className="lg:col-span-3 space-y-6">
        {/* Student list grid table */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-blue-100/30 shadow-sm p-6 space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-neutral-800">Bảng theo sát năng lực từng học sinh</h3>
            <p className="text-xs text-neutral-500 mt-1">Dữ liệu tổng hợp từ các lần lập dàn ý và cải cách trước - sau của học trò.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-neutral-700 min-w-[550px]" id="teacher-roster-table">
              <thead className="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-50/70 border-b border-neutral-200/50">
                <tr>
                  <th className="p-3">Học sinh</th>
                  <th className="p-3">Điểm TB</th>
                  <th className="p-3">Số đề đã luyện</th>
                  <th className="p-3">Thế mạnh vượt trội</th>
                  <th className="p-3">Cần nâng cấp</th>
                  <th className="p-3">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {ROSTER_MOCK.map((student, id) => {
                  const isSelected = selectedStudent?.name === student.name;
                  return (
                    <tr 
                      key={id}
                      onClick={() => setSelectedStudent(student)}
                      className={`hover:bg-neutral-50/50 transition cursor-pointer ${
                        isSelected ? 'bg-amber-50/40 text-amber-900' : ''
                      }`}
                    >
                      <td className="p-3 flex items-center space-x-2 font-bold">
                        <span className="text-xl">{student.avatar}</span>
                        <span>{student.name}</span>
                      </td>
                      <td className="p-3 font-sans">
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[11px] ${
                          student.avgScore >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {student.avgScore}đ
                        </span>
                      </td>
                      <td className="p-3 font-semibold text-neutral-600">{student.count} chủ đề</td>
                      <td className="p-3 text-neutral-600 leading-snug">{student.strongSkill}</td>
                      <td className="p-3 text-neutral-500 leading-snug">{student.weakSkill}</td>
                      <td className="p-3">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }}
                          className="px-2.5 py-1 bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-neutral-900 rounded-lg text-[10px] font-bold transition select-none"
                        >
                          Soi kĩ 🔎
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected student details & automated reports creator panel */}
        <AnimatePresence mode="wait">
          {selectedStudent && (
            <motion.div
              key={selectedStudent.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl border border-blue-100/30 shadow-sm p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between border-b border-neutral-100 pb-3 gap-3">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl bg-neutral-100 p-2 rounded-xl">{selectedStudent.avatar}</span>
                  <div>
                    <h4 className="text-sm font-extrabold text-neutral-800">{selectedStudent.name} • Folder tiến trình sư phạm</h4>
                    <p className="text-xs text-neutral-400 mt-0.5">Học lực TB đạt: <strong className="text-amber-600 font-bold">{selectedStudent.avgScore}/100đ</strong> • Đã tích lộc dồi dào</p>
                  </div>
                </div>

                <div className="flex space-x-2 w-full sm:w-auto">
                  <button
                    onClick={() => handleSendToParent(selectedStudent.name)}
                    className="flex items-center justify-center space-x-1 flex-1 sm:flex-initial px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-xl text-xs transition shadow-md hover:shadow-lg cursor-pointer select-none"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Gửi thư phụ huynh 📧</span>
                  </button>
                </div>
              </div>

              {/* Alert success banner */}
              {reportSuccessMsg && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-900 font-extrabold text-xs leading-relaxed">
                  ✓ {reportSuccessMsg}
                </div>
              )}

              {/* Interactive Student Letter Template card */}
              <div className="p-5 rounded-2xl bg-neutral-50/70 border border-neutral-200/50 space-y-4">
                <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Mẫu thư gởi phụ huynh định kì (Tạo tự động bằng AI)</span>
                
                <div className="space-y-3 text-xs text-neutral-700 leading-relaxed font-serif bg-white p-5 rounded-xl border border-neutral-100">
                  <p>Kính gởi Bác Phụ huynh em <strong>{selectedStudent.name}</strong>,</p>
                  <p>
                    VietMaster 5 xin báo cáo kết quả rèn luyện lập sườn dàn bài tập làm văn của con trong tuần qua.
                  </p>
                  <p>
                    • Bé được ghi nhận có năng lực ưu việt: <strong className="text-emerald-800 font-bold">"{selectedStudent.strongSkill}"</strong>, làm bài cực kỳ hăng hái.
                  </p>
                  <p>
                    • Tuy vậy, kĩ năng bé cần tiếp tục lưu ý dặn dò cải thiện tại nhà là: <strong className="text-rose-800 font-bold">"{selectedStudent.weakSkill}"</strong>. Phụ huynh hãy nhắc bé đọc kỹ lại kho từ vựng và tự làm các câu đố sắp xếp thẻ bài nhé!
                  </p>
                  <p>
                    Hệ thống đã lưu đầy đủ hồ sơ Portfolio Trước vs Sau để nhà trường và gia đình cùng theo sát sự tự chỉnh sửa, tiếp thu sửa lỗi của bé. Trân trọng cảm ơn!
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
