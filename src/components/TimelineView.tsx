import { motion } from 'motion/react';
import { School, Users, Rss, Megaphone, User, ChevronRight, Clipboard, Award, ShieldAlert, Sparkles, Heart } from 'lucide-react';
import { TIMELINE_LIST, TIMELINE_ME_AVATAR } from '../data';
import { TabType } from '../types';

interface TimelineProps {
  onNavigateNext: (tab: TabType) => void;
}

export default function TimelineView({ onNavigateNext }: TimelineProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'school':
        return School;
      case 'groups':
        return Users;
      case 'rss_feed':
        return Rss;
      case 'auto_awesome':
        return Sparkles;
      case 'campaign':
        return Megaphone;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 md:px-6">
      {/* Timeline Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#2e3230] mb-2 tracking-tight">
          Career Journey
        </h2>
        <p className="text-sm text-[#5e5548] leading-relaxed max-w-lg mx-auto opacity-90">
          김태희의 성장 과정을 iMessage 스타일의 대화 형식으로 확인해 보세요.
        </p>
      </div>

      {/* Main Container mirroring screenshot list layout */}
      <div className="space-y-8 relative z-10 w-full mb-12">
        {/* User Question chat block */}
        <div className="flex justify-end">
          <div className="bg-[#4a7c59] text-white px-6 py-4 rounded-3xl rounded-br-none max-w-[80%] shadow-md">
            <p className="text-sm md:text-base leading-relaxed">
              저의 경력을 정리해서 보여주세요!
            </p>
            <span className="text-[10px] opacity-75 block text-right mt-2 font-mono">오후 2:30</span>
          </div>
        </div>

        {/* Bot response block wrapping timeline */}
        <div className="flex justify-start gap-3 w-full">
          <div className="w-10 h-10 rounded-full bg-[#f0ece4] overflow-hidden shrink-0 flex items-center justify-center border border-[#c4c8bc]/30">
            <img
              alt="Bot avatar"
              className="w-8 h-8 object-cover rounded-full"
              src={TIMELINE_ME_AVATAR}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Core Timeline Wrap Card */}
          <div className="bg-white text-[#2e3230] px-6 py-6 pb-8 md:p-8 rounded-3xl rounded-bl-none max-w-[90%] md:max-w-full flex-1 shadow-sm border border-[#c4c8bc]/20">
            <p className="text-sm md:text-base leading-relaxed mb-8 font-sans">
              물론이죠! 태희님이 걸어온 길과 현재 진행 중인 활동들을 시간 순서대로 정리해 보았습니다. 🌱
            </p>

            {/* Vertical Dot-connected Line */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="relative pl-1 md:pl-4 space-y-10"
            >
              <div className="absolute left-6 md:left-9 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#4a7c59]/20 via-[#4a7c59]/40 to-transparent"></div>

              {TIMELINE_LIST.map((item, idx) => {
                const IconComponent = getIcon(item.icon);
                const isHighlight = !!item.highlight;
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex gap-4 md:gap-6 relative z-10 text-left items-start group"
                  >
                    {/* Circle icon marker wrapper */}
                    <div className="shrink-0 relative">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                          ${isHighlight
                            ? 'bg-[#4a7c59] text-white ring-4 ring-[#c8e8d0]/50 animate-pulse'
                            : 'bg-[#78a886]/10 text-[#4a7c59] group-hover:bg-[#4a7c59] group-hover:text-white'
                          }
                        `}
                      >
                        <IconComponent size={20} className="stroke-[2.2px]" />
                      </div>
                    </div>

                    {/* Timeline text content block */}
                    <div className="pt-1">
                      <span className="text-xs font-bold text-[#4a7c59] tracking-widest uppercase mb-1 block font-sans">
                        {item.period}
                      </span>
                      <h3 className="text-[17px] font-bold text-[#2e3230] mb-0.5 leading-snug">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <h4 className="text-xs font-bold text-[#705c30] mb-2 font-sans">
                          {item.subtitle}
                        </h4>
                      )}
                      <p className="text-xs md:text-sm text-[#5e5548] leading-relaxed opacity-95">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Bottom transition footer and signature line */}
            <div className="mt-12 pt-6 border-t border-[#c4c8bc]/20">
              <p className="text-xs md:text-sm italic text-[#5e5548] mb-6">
                앞으로도 계속해서 채워나갈 저의 새로운 기록들을 기대해 주세요!
              </p>
              <div className="flex justify-end gap-3 flex-wrap">
                <button
                  onClick={() => onNavigateNext('contact')}
                  className="interactive-trigger flex items-center gap-2 bg-[#4a7c59] text-white px-6 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-transform shadow-sm cursor-pointer"
                >
                  <span className="text-xs">연락처 및 Q&A방 가기</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
            <span className="text-[10px] opacity-75 block mt-2 text-right font-mono">오후 2:31 • Read</span>
          </div>
        </div>
      </div>
    </div>
  );
}
