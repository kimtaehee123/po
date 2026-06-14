import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Calendar, PlusCircle, ArrowUp, Award, GraduationCap, Landmark, Milestone } from 'lucide-react';
import { EDUCATION_LIST } from '../data';

interface EducationProps {
  onNavigateNext: () => void;
}

export default function EducationView({ onNavigateNext }: EducationProps) {
  const [activeSubTab, setActiveSubTab] = useState<'hallym' | 'induk'>('hallym');

  const selectedEdu = EDUCATION_LIST.find((edu) => edu.id === activeSubTab) || EDUCATION_LIST[0];

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 md:px-6">
      {/* Sub Chat-Room Selection Tab Bar */}
      <div className="flex justify-center gap-3 mb-6 relative z-10">
        <button
          onClick={() => setActiveSubTab('hallym')}
          className={`interactive-trigger px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all duration-300 border cursor-pointer
            ${activeSubTab === 'hallym'
              ? 'bg-[#4a7c59] text-white border-[#4a7c59] shadow-sm scale-105'
              : 'bg-white text-[#5e5548] border-[#c4c8bc]/30 hover:bg-[#eae6de]/30'
            }
          `}
        >
          <GraduationCap size={16} />
          <span>한림대학교 미래융합스쿨</span>
        </button>

        <button
          onClick={() => setActiveSubTab('induk')}
          className={`interactive-trigger px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all duration-300 border cursor-pointer
            ${activeSubTab === 'induk'
              ? 'bg-[#4a7c59] text-white border-[#4a7c59] shadow-sm scale-105'
              : 'bg-white text-[#5e5548] border-[#c4c8bc]/30 hover:bg-[#eae6de]/30'
            }
          `}
        >
          <Landmark size={16} />
          <span>인덕대학교 경영비서학과</span>
        </button>
      </div>

      {/* iMessage Style Dialogue Header */}
      <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-[#c4c8bc]/20 p-4 mb-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-[#e4e0d8] border border-[#c4c8bc]/30 shadow-inner">
            <img
              alt={selectedEdu.schoolName}
              className="w-full h-full object-cover"
              src={selectedEdu.logoUrl}
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="font-headline text-base font-bold text-[#2e3230]">
              {selectedEdu.schoolName}
            </h3>
            <p className="text-xs text-[#5e5548] font-sans opacity-95">
              {selectedEdu.department} • {selectedEdu.period}
            </p>
          </div>
        </div>
        <div className="text-xs font-mono font-semibold tracking-wider text-[#705c30] bg-[#faf6f0] px-3.5 py-1.5 rounded-full shadow-sm">
          {activeSubTab === 'hallym' ? 'CURRENT EDUCATION' : 'PAST ACADEMIC'}
        </div>
      </div>

      {/* iMessage Scroll Window */}
      <div className="flex-1 bg-[#f5f1ea]/50 border border-[#c4c8bc]/20 rounded-3xl p-5 md:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6 shadow-inner relative min-h-[500px]">
        {/* Timestamp Divider */}
        <div className="flex justify-center my-2">
          <span className="bg-[#eae6de] px-4 py-1.5 rounded-full text-[#5e5548] font-bold tracking-widest text-[11px] shadow-sm uppercase">
            {activeSubTab === 'hallym' ? 'Today, 08:19 AM' : 'TUESDAY, 09:41 AM'}
          </span>
        </div>

        {/* 1. Received Question Message (Gray, Left-aligned) */}
        {selectedEdu.questions.map((msg, idx) => (
          <motion.div
            key={`q-${idx}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-start max-w-[85%] md:max-w-[70%]"
          >
            <div className="bg-[#eae6de] text-[#2e3230] px-5 py-4 rounded-2xl message-bubble-left shadow-sm border border-[#c4c8bc]/10">
              <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                {msg}
              </p>
            </div>
          </motion.div>
        ))}

        {/* 2. Sent Answer Messages (Green, Right-aligned) */}
        <div className="flex flex-col gap-4 items-end self-end max-w-[85%] md:max-w-[70%]">
          {selectedEdu.answers.map((ans, idx) => {
            const hasLinks = ans.links && ans.links.length > 0;
            return (
              <motion.div
                key={`a-${idx}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 + 0.2 }}
                className="w-full flex flex-col items-end"
              >
                {/* 2-1) If Answer is general text */}
                {!hasLinks && (
                  <div className="bg-[#4a7c59] text-white px-5 py-4 rounded-2xl message-bubble-right shadow-md">
                    <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                      {ans.text}
                    </p>
                  </div>
                )}

                {/* 2-2) Extra Badge Container inside chat (e.g. Birthday information) */}
                {ans.badge && (
                  <div className="mt-3 bg-[#705c30] text-[#f8e0a8] p-4 rounded-2xl message-bubble-right shadow-md flex flex-col gap-1 text-left w-64">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="stroke-[2.5px]" />
                      <span className="text-[10px] font-bold uppercase tracking-widest font-sans">생년월일</span>
                    </div>
                    <span className="font-sans font-bold text-lg select-all">
                      {ans.badge}
                    </span>
                  </div>
                )}

                {/* 2-3) Attachment Link Cards (Grid standard attachment links) */}
                {hasLinks && ans.links && (
                  <div className="w-full mt-4 flex flex-col gap-4">
                    {/* Link description bubble */}
                    <div className="bg-[#4a7c59] text-white px-5 py-4 rounded-2xl message-bubble-right shadow-md self-end">
                      <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                        {ans.text}
                      </p>
                    </div>

                    {/* Hallym standard dynamic links */}
                    {activeSubTab === 'hallym' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
                        {ans.links.map((link, lIdx) => (
                          <a
                            key={lIdx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive-trigger block bg-white border border-[#c4c8bc]/30 p-5 rounded-2xl shadow-sm hover:bg-[#eae6de]/30 hover:-translate-y-0.5 transition-all text-left group"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <div className="p-2.5 bg-[#4a7c59]/10 rounded-xl text-[#4a7c59]">
                                {/* Material Icons 대체 Lucide Icon */}
                                <Landmark size={22} />
                              </div>
                              <ExternalLink size={14} className="text-[#2e3230]/40 group-hover:text-[#4a7c59] transition-colors" />
                            </div>
                            <div className="overflow-hidden">
                              <p className="text-[10px] text-[#74796e] font-sans font-bold uppercase tracking-wider mb-0.5">
                                {lIdx === 0 ? 'UNIVERSITY LINK' : 'MAJOR LINK'}
                              </p>
                              <h4 className="font-headline font-bold text-sm text-[#2e3230] leading-tight truncate">
                                {link.title}
                              </h4>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Induk standard link cards with campus background image */}
                    {activeSubTab === 'induk' && (
                      <div className="w-full max-w-sm sm:max-w-md mt-2 self-end">
                        <a
                          href={ans.links[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="interactive-trigger block bg-white rounded-2xl overflow-hidden shadow-md border border-[#c4c8bc]/30 group hover:-translate-y-1 transition-all"
                        >
                          <div className="h-28 bg-[#c8e8d0] flex items-center justify-center overflow-hidden relative">
                            <img
                              alt="Induk University Campus"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTPFMoS9-YApo_0NFullON5-L4UPWBrZm8vbBcDYnAeUvWhNCTW36b2sR6-asOvfZL45mDHls1b3Ev7fUzIPkhiFtCX3HoU-LiEt9PtIqSWrFaHXe2rxhhGH1CKK6IpUehaBG1b6WT5Od1srtgyK0gCgCpD5ACMobCdC6CS-02_0kxHZgPwX8mkihpcLgu5MSlkAOz9Lz3WzKjPG3rKaBjCiVRy17uDBThKJGrY84aBEVPU2OlmTI0TU-sHWTSAEnjwQk-HqVCwhg"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/10"></div>
                          </div>
                          <div className="p-4 bg-white text-left">
                            <h4 className="font-headline font-bold text-[#4a7c59] text-base mb-1">
                              인덕대학교 스마트경영비서학과
                            </h4>
                            <p className="text-xs text-[#5e5548] opacity-90 leading-tight">
                              혁신적인 비즈니스 인재를 양성하는 글로벌 대학
                            </p>
                            <div className="mt-3 flex items-center justify-between border-t border-[#c4c8bc]/20 pt-3">
                              <span className="text-[10px] text-[#74796e] font-sans font-bold uppercase tracking-wider">
                                induk.ac.kr
                              </span>
                              <div className="flex items-center gap-1 bg-[#4a7c59] text-white px-3 py-1 rounded-full text-[10px] font-bold">
                                <span>방문하기</span>
                                <ExternalLink size={10} />
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
          {/* Read Status marker */}
          <span className="text-[10px] text-[#5e5548]/70 font-bold mr-2 mt-1">Read</span>
        </div>

        {/* 3. Navigation Call-to-Action to Projects/Activities */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="flex justify-end mt-4 relative z-10"
        >
          <button
            onClick={onNavigateNext}
            className="interactive-trigger group flex items-center gap-2 bg-[#4a7c59] text-white px-6 py-3.5 rounded-full font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>다음 프로젝트 보기</span>
            <ArrowUp className="stroke-[2.5px] rotate-90 group-hover:translate-x-1 transition-transform" size={16} />
          </button>
        </motion.div>
      </div>

      {/* Styled iMessage Interactive Typing Input Area */}
      <div className="bg-[#faf6f0]/90 backdrop-blur-md px-4 py-4 border-t border-[#c4c8bc]/20 mt-4 rounded-3xl flex items-center gap-3">
        <button className="text-[#4a7c59]/70 hover:text-[#4a7c59] transition-colors p-1 cursor-not-allowed">
          <PlusCircle size={24} />
        </button>
        <div className="flex-grow bg-[#eae6de]/50 rounded-full px-5 py-3 flex items-center justify-between border border-[#c4c8bc]/20">
          <span className="text-[#4a4e4a]/60 text-sm font-sans">
            {activeSubTab === 'hallym' ? '위 링크를 바탕으로 한림대에 대해 소개했습니다.' : '인덕대 스마트경영비서학과를 소개했습니다.'}
          </span>
        </div>
        <button className="w-10 h-10 rounded-full bg-[#4a7c59] text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer">
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  );
}
