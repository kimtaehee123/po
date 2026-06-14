import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, ArrowUp, PlusCircle, Headphones, Briefcase, Zap, Landmark, Award, Instagram, LayoutGrid } from 'lucide-react';
import { PROJECTS_LIST, ACTIVITIES_LIST } from '../data';

interface ProjectsProps {
  onNavigateNext: () => void;
  activeProj?: 'studyo' | 'evenlylog' | 'fittingmodel' | 'induk_activity' | 'sagye_activity' | 'church_activity';
  setActiveProj?: (id: 'studyo' | 'evenlylog' | 'fittingmodel' | 'induk_activity' | 'sagye_activity' | 'church_activity') => void;
}

export default function ProjectsView({ onNavigateNext, activeProj: propActiveProj, setActiveProj: propSetActiveProj }: ProjectsProps) {
  const [internalActiveProj, setInternalActiveProj] = useState<'studyo' | 'evenlylog' | 'fittingmodel' | 'induk_activity' | 'sagye_activity' | 'church_activity'>('studyo');

  const activeProj = propActiveProj !== undefined ? propActiveProj : internalActiveProj;
  const setActiveProj = propSetActiveProj !== undefined ? propSetActiveProj : setInternalActiveProj;
  const [galleriesExpanded, setGalleriesExpanded] = useState<Record<string, boolean>>({});

  const subTabs = [
    { id: 'studyo', label: 'Study O', icon: Headphones, type: 'project' },
    { id: 'evenlylog', label: 'EVENLY LOG', icon: Zap, type: 'project' },
    { id: 'fittingmodel', label: '배샵 피팅모델', icon: Briefcase, type: 'project' },
    { id: 'induk_activity', label: '인덕대 동아리 및 학생회', icon: Landmark, type: 'activity' },
    { id: 'sagye_activity', label: '한림대 학생회 사계', icon: Award, type: 'activity' },
    { id: 'church_activity', label: '호산나전원교회 인스타', icon: Instagram, type: 'activity' }
  ] as const;

  const currentTabInfo = subTabs.find((tab) => tab.id === activeProj)!;

  // Determine current active content
  const selectedProj = PROJECTS_LIST.find((p) => p.id === activeProj);
  const selectedActivity = ACTIVITIES_LIST.find((act) => act.id === activeProj);

  const toggleGallery = (qaIdx: number) => {
    setGalleriesExpanded((prev) => ({
      ...prev,
      [`${activeProj}-${qaIdx}`]: !prev[`${activeProj}-${qaIdx}`]
    }));
  };

  const handleNext = () => {
    const currentIndex = subTabs.findIndex((tab) => tab.id === activeProj);
    if (currentIndex < subTabs.length - 1) {
      const nextTab = subTabs[currentIndex + 1];
      setActiveProj(nextTab.id);
      
      // Smooth scroll the message view up when changing projects
      const scrollContainer = document.getElementById('chat-scroll-container');
      if (scrollContainer) {
        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      onNavigateNext();
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 md:px-6">
      {/* Dynamic Sub Tab controls */}
      <div className="flex justify-center flex-wrap gap-2.5 mb-6 relative z-10">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeProj === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveProj(tab.id)}
              className={`interactive-trigger px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold flex items-center gap-2 transition-all duration-300 border cursor-pointer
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
          <div className="w-12 h-12 rounded-full overflow-hidden bg-[#e4e0d8] border border-[#c4c8bc]/30 shadow-inner shrink-0">
            <img
              alt={currentTabInfo.type === 'project' ? selectedProj?.title : selectedActivity?.title}
              className="w-full h-full object-cover"
              src={currentTabInfo.type === 'project' ? selectedProj?.logoUrl : selectedActivity?.logoUrl}
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="font-headline text-base font-bold text-[#2e3230]">
              {currentTabInfo.type === 'project' ? selectedProj?.title : selectedActivity?.title}
            </h3>
            <p className="text-xs text-[#5e5548] font-sans opacity-95">
              {currentTabInfo.type === 'project' ? selectedProj?.subtitle : selectedActivity?.orgName} • {currentTabInfo.type === 'project' ? selectedProj?.period : selectedActivity?.period}
            </p>
          </div>
        </div>
        <div className="text-xs font-mono font-bold tracking-wider text-white bg-[#4a7c59] px-3.5 py-1.5 rounded-full shadow-sm">
          {currentTabInfo.type === 'project' ? 'PROJECT ARCHIVE' : 'CAMPUS & SOCIAL'}
        </div>
      </div>

      {/* Main Dialogue Scroll body */}
      <div 
        id="chat-scroll-container"
        className="flex-1 bg-[#f5f1ea]/50 border border-[#c4c8bc]/20 rounded-3xl p-5 md:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6 shadow-inner relative min-h-[500px]"
      >
        {/* Date divider */}
        <div className="flex justify-center my-2">
          <span className="bg-[#eae6de] px-4 py-1.5 rounded-full text-[#5e5548] font-bold tracking-widest text-[11px] shadow-sm uppercase">
            {activeProj === 'studyo' ? 'Tuesday, June 2, 2026' : 
             activeProj === 'evenlylog' ? 'Tuesday, June 9, 2026' : 
             activeProj === 'fittingmodel' ? 'Saturday, April 18, 2026' : 
             activeProj === 'induk_activity' ? 'Project Archive, 2025' : 
             activeProj === 'sagye_activity' ? 'Activities Archive, 2026' : 
             'Church Archive, 2026'}
          </span>
        </div>

        {/* Render base on type (Project vs Activity) */}
        {currentTabInfo.type === 'project' && selectedProj && (
          <>
            {/* 1. Received Question Bubble (Left, Gray) */}
            <motion.div
              key={`q-${activeProj}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-start max-w-[85%] md:max-w-[70%]"
            >
              <div className="bg-[#eae6de] text-[#2e3230] px-5 py-4 rounded-2xl message-bubble-left shadow-sm border border-[#c4c8bc]/10">
                <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                  {selectedProj.question}
                </p>
              </div>
            </motion.div>

            {/* 2. Sent Answer Bubble (Right, Green) */}
            <motion.div
              key={`a-${activeProj}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-end self-end max-w-[85%] md:max-w-[70%]"
            >
              <div className="bg-[#4a7c59] text-white px-5 py-4 rounded-2xl message-bubble-right shadow-md">
                <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                  {selectedProj.answer}
                </p>
              </div>
            </motion.div>

            {/* 3. Attachment Visual Image Card (Right, Green back card) */}
            <motion.div
              key={`media-${activeProj}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col items-end self-end w-full max-w-[90%] md:max-w-[75%]"
            >
              <div className="bg-[#4a7c59] text-white rounded-3xl message-bubble-right shadow-md overflow-hidden w-full border border-white/10">
                {/* Project Cover Block */}
                <div className="relative group overflow-hidden aspect-video">
                  <a href={selectedProj.links[0].url} target="_blank" rel="noopener noreferrer" className="block w-full h-full relative cursor-pointer">
                    <img
                      alt={selectedProj.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src={selectedProj.mainImage}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                    <div className="absolute bottom-4 left-5 text-white">
                      <p className="text-[10px] font-sans font-bold uppercase tracking-widest opacity-80 mb-0.5">
                        {activeProj === 'studyo' ? '2026 DAH' : activeProj === 'evenlylog' ? '2026 RISE UP' : '2026 LINGERIE MODEL'}
                      </p>
                      <h3 className="font-sans font-bold text-lg md:text-xl">
                        {selectedProj.subtitle}
                      </h3>
                    </div>
                  </a>
                </div>

                {/* Action buttons embedded like iMessage Rich Attachment Card */}
                <div className="p-4 bg-white/5 flex flex-col gap-2">
                  {selectedProj.instruction && (
                    <p className="text-xs text-white/80 font-sans px-1 mb-1">
                      {selectedProj.instruction}
                    </p>
                  )}
                  <div className="flex gap-3">
                    {selectedProj.links.map((link, lIdx) => (
                      <a
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive-trigger flex-1 bg-white text-[#4a7c59] py-3 rounded-xl font-sans font-bold text-sm text-center shadow-sm hover:bg-[#c8e8d0] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{link.title}</span>
                        <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <span className="text-[10px] text-[#5e5548]/70 font-bold mr-2 mt-1">오후 02:45 • Read</span>
            </motion.div>
          </>
        )}

        {/* Render Activity type */}
        {currentTabInfo.type === 'activity' && selectedActivity && (
          selectedActivity.qas.map((item, qaIdx) => {
            const isExpanded = !!galleriesExpanded[`${activeProj}-${qaIdx}`];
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
          })
        )}

        {/* 4. Bottom Tab Navigation button action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-10 relative z-10"
        >
          <button
            onClick={handleNext}
            className="interactive-trigger group flex items-center gap-3 bg-[#4a7c59] text-white px-8 py-4 rounded-full font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>
              {activeProj === 'church_activity' 
                ? '전체 대외활동 단계 보기' 
                : '다음 프로젝트 감상하기'}
            </span>
            <ArrowUp className="stroke-[2.5px] rotate-90 group-hover:translate-x-1 transition-transform" size={16} />
          </button>
        </motion.div>
      </div>

      {/* Styled iMessage Input footer */}
      <div className="bg-[#faf6f0]/90 backdrop-blur-md px-4 py-4 border-t border-[#c4c8bc]/20 mt-4 rounded-3xl flex items-center gap-3">
        <button className="text-[#4a7c59]/70 hover:text-[#4a7c59] transition-colors p-1 cursor-not-allowed">
          <PlusCircle size={24} />
        </button>
        <div className="flex-grow bg-[#eae6de]/50 rounded-full px-5 py-3 flex items-center justify-between border border-[#c4c8bc]/20">
          <span className="text-[#4a4e4a]/60 text-sm font-sans">
            {currentTabInfo.type === 'project' ? selectedProj?.title : selectedActivity?.title} 소개 내용을 감상해보세요.
          </span>
        </div>
        <button 
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-[#4a7c59] text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  );
}
