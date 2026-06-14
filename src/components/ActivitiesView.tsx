import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, ArrowUp, PlusCircle, LayoutGrid, Image, Instagram, Landmark, Award } from 'lucide-react';
import { ACTIVITIES_LIST } from '../data';

interface ActivitiesProps {
  onNavigateNext: () => void;
}

export default function ActivitiesView({ onNavigateNext }: ActivitiesProps) {
  const [activeTab, setActiveTab] = useState<'sagye_activity' | 'induk_activity' | 'church_activity'>('sagye_activity');
  const [galleriesExpanded, setGalleriesExpanded] = useState<Record<string, boolean>>({});

  const selectedActivity = ACTIVITIES_LIST.find((act) => act.id === activeTab) || ACTIVITIES_LIST[0];

  const subTabs = [
    { id: 'sagye_activity', label: '한림대 학생회 사계', icon: Award },
    { id: 'induk_activity', label: '인덕대 동아리 및 학생회', icon: Landmark },
    { id: 'church_activity', label: '교회 온라인 홍보 기획', icon: Instagram }
  ] as const;

  const toggleGallery = (qaIdx: number) => {
    setGalleriesExpanded((prev) => ({
      ...prev,
      [`${activeTab}-${qaIdx}`]: !prev[`${activeTab}-${qaIdx}`]
    }));
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 md:px-6">
      {/* Sub tabs list */}
      <div className="flex justify-center flex-wrap gap-2.5 mb-6 relative z-10">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`interactive-trigger px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold flex items-center gap-2 transition-all duration-300 border cursor-pointer
                ${isActive
                  ? 'bg-[#4a7c59] text-white border-[#4a7c59] shadow-md scale-105'
                  : 'bg-white text-[#5e5548] border-[#c4c8bc]/30 hover:bg-[#eae6de]/30'
                }
              `}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* iMessage Header */}
      <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-[#c4c8bc]/20 p-4 mb-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-[#e4e0d8] border border-[#c4c8bc]/30 shadow-inner">
            <img
              alt={selectedActivity.title}
              className="w-full h-full object-cover"
              src={selectedActivity.logoUrl}
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="font-headline text-base font-bold text-[#2e3230]">
              {selectedActivity.title}
            </h3>
            <p className="text-xs text-[#5e5548] font-sans opacity-95">
              {selectedActivity.orgName} • {selectedActivity.period}
            </p>
          </div>
        </div>
        <div className="text-xs font-mono font-bold tracking-wider text-[#705c30] bg-[#f8e0a8] px-3.5 py-1.5 rounded-full shadow-sm">
          CAMPUS & SOCIAL
        </div>
      </div>

      {/* iMessage Main scroll feed */}
      <div className="flex-1 bg-[#f5f1ea]/50 border border-[#c4c8bc]/20 rounded-3xl p-5 md:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6 shadow-inner relative min-h-[500px]">
        {/* Date stamp selection */}
        <div className="flex justify-center my-2">
          <span className="bg-[#eae6de] px-4 py-1.5 rounded-full text-[#5e5548] font-bold tracking-widest text-[11px] shadow-sm uppercase">
            {activeTab === 'sagye_activity' ? 'Activities Archive, 2026' : activeTab === 'induk_activity' ? 'Project Archive, 2025' : 'CHURCH ARCHIVE, 2025-2026'}
          </span>
        </div>

        {/* Dynamic QA Chat dialogue map */}
        {selectedActivity.qas.map((item, qaIdx) => {
          const isExpanded = !!galleriesExpanded[`${activeTab}-${qaIdx}`];
          const hasGallery = item.galleryImages && item.galleryImages.length > 0;
          return (
            <div key={qaIdx} className="flex flex-col gap-5 w-full">
              {/* Question bubble (Left-aligned, gray background) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-start max-w-[85%] md:max-w-[70%]"
              >
                <div className="bg-[#eae6de] text-[#2e3230] px-5 py-3.5 rounded-2xl message-bubble-left shadow-sm border border-[#c4c8bc]/10">
                  <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                    {item.question}
                  </p>
                </div>
              </motion.div>

              {/* Answer bubble with rich photo attachments (Right-aligned, forest green background) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="flex flex-col items-end self-end w-full max-w-[90%] md:max-w-[75%]"
              >
                <div className="bg-[#4a7c59] text-white p-5 rounded-3xl message-bubble-right shadow-md w-full border border-white/10 text-left">
                  <p className="font-sans leading-relaxed text-[15px] md:text-[16px] mb-4">
                    {item.answer}
                  </p>

                  {/* Interactive Accordion control drawer */}
                  <div className="flex flex-col gap-3 mt-4 w-full">
                    {/* Toggle button */}
                    {hasGallery && (
                      <button
                        onClick={() => toggleGallery(qaIdx)}
                        className="interactive-trigger flex items-center justify-between w-full bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl px-4 py-3 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-wider">
                          <LayoutGrid size={15} />
                          <span>{item.galleryToggleLabel || '갤러리 열기'}</span>
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          className="font-mono text-base text-white"
                        >
                          ▼
                        </motion.span>
                      </button>
                    )}

                    {/* Instagram direct link embedded button */}
                    {item.instagramUrl && (
                      <a
                        href={item.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-trigger flex items-center justify-center gap-2 bg-[#eae6de]/20 hover:bg-[#eae6de]/30 text-white rounded-xl py-3 text-xs font-bold border border-white/20 cursor-pointer"
                      >
                        <Instagram size={14} />
                        <span>공식 인스타그램 둘러보기</span>
                      </a>
                    )}

                    {/* AnimatePresence for gallery dropdown rendering */}
                    <AnimatePresence>
                      {isExpanded && hasGallery && item.galleryImages && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                          className="overflow-hidden bg-white/5 rounded-xl border border-white/10 mt-2 p-3 shadow-inner"
                        >
                          <div className={`grid gap-3 ${item.galleryImages.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                            {item.galleryImages.map((img, imgIdx) => (
                              <div
                                key={imgIdx}
                                className="overflow-hidden rounded-xl border border-white/10 shadow-sm relative group"
                              >
                                <img
                                  alt={`gallery-${imgIdx}`}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  src={img}
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <span className="text-[10px] text-[#5e5548]/70 font-bold mr-2 mt-1">Read</span>
              </motion.div>
            </div>
          );
        })}

        {/* Action navigator block */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-8 relative z-10"
        >
          <button
            onClick={onNavigateNext}
            className="interactive-trigger group flex items-center gap-3 bg-[#4a7c59] text-white px-8 py-4 rounded-full font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>Q & A 및 연락처 보기</span>
            <ArrowUp className="stroke-[2.5px] rotate-90 group-hover:translate-x-1 transition-transform" size={16} />
          </button>
        </motion.div>
      </div>

      {/* Input footer container */}
      <div className="bg-[#faf6f0]/90 backdrop-blur-md px-4 py-4 border-t border-[#c4c8bc]/20 mt-4 rounded-3xl flex items-center gap-3">
        <button className="text-[#4a7c59]/70 hover:text-[#4a7c59] transition-colors p-1 cursor-not-allowed">
          <PlusCircle size={24} />
        </button>
        <div className="flex-grow bg-[#eae6de]/50 rounded-full px-5 py-3 flex items-center justify-between border border-[#c4c8bc]/20">
          <span className="text-[#4a4e4a]/60 text-sm font-sans">
            김태희님의 경이로운 리더십 및 대외 활동 기획 기록입니다.
          </span>
        </div>
        <button className="w-10 h-10 rounded-full bg-[#4a7c59] text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer">
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  );
}
