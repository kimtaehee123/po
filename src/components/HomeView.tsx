import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Award, Compass, Heart } from 'lucide-react';
import { ME_INTRO } from '../data';
import { TabType } from '../types';

interface HomeProps {
  onNavigate: (tab: TabType) => void;
}

export default function HomeView({ onNavigate }: HomeProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const cards = [
    {
      title: ME_INTRO.features[0].title,
      desc: ME_INTRO.features[0].description,
      icon: Compass,
      color: 'bg-[#eae6de]/50 border-[#c4c8bc]/30'
    },
    {
      title: ME_INTRO.features[1].title,
      desc: ME_INTRO.features[1].description,
      icon: Award,
      color: 'bg-[#eae6de]/50 border-[#c4c8bc]/30'
    },
    {
      title: ME_INTRO.features[2].title,
      desc: ME_INTRO.features[2].description,
      icon: Heart,
      color: 'bg-[#eae6de]/50 border-[#c4c8bc]/30'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center min-h-[80vh] py-10 px-4 max-w-5xl mx-auto overflow-hidden text-center"
    >
      {/* Avatar Container */}
      <motion.div
        variants={itemVariants}
        className="relative mb-12 group"
      >
        <div className="absolute -inset-4 bg-[#c8e8d0]/40 rounded-full blur-3xl group-hover:bg-[#c8e8d0]/60 transition-all duration-700"></div>
        {/* Soft floating dynamic animation for organic feeling */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-52 h-52 md:w-60 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg transition-transform duration-500"
        >
          <img
            alt={ME_INTRO.name}
            className="w-full h-full object-cover"
            src={ME_INTRO.avatarUrl}
            style={{ objectPosition: 'center 20%' }}
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute -bottom-2 -right-1 bg-[#705c30] text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-widest shadow-md">
          {ME_INTRO.name}
        </div>
      </motion.div>

      {/* Hero Welcome Text */}
      <motion.div variants={itemVariants} className="max-w-2xl space-y-6">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-[#2e3230] leading-tight tracking-tight font-bold">
          김태희의 <span className="text-[#4a7c59] italic font-semibold">포트폴리오</span>
        </h1>
        <p className="font-sans text-[#4a4e4a] text-lg md:text-xl leading-relaxed max-w-xl mx-auto opacity-95">
          저는 <strong className="text-[#2e3230] font-bold">인문학적 통찰과 다양한 디자인, 기획 경험을 가진 사람</strong>입니다.
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        variants={itemVariants}
        className="pt-10 flex flex-wrap items-center justify-center gap-4 relative z-10"
      >
        {/* Main CTA */}
        <button
          onClick={() => onNavigate('education')}
          className="interactive-trigger group relative inline-flex items-center justify-center px-8 py-4 bg-[#4a7c59] text-white rounded-full text-base font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <span>감상 시작하기</span>
          <ArrowRight className="ml-3 group-hover:translate-x-1.5 transition-transform" size={18} />
        </button>

        {/* Secondary CTA */}
        <button
          onClick={() => onNavigate('timeline')}
          className="interactive-trigger inline-flex items-center gap-1 text-[#5e5548] font-semibold hover:text-[#4a7c59] transition-colors border-b-2 border-transparent hover:border-[#4a7c59] pb-1 cursor-pointer"
        >
          <span>전체 경력 한눈에 보기</span>
          <ChevronRight size={16} />
        </button>
      </motion.div>

      {/* Brand Benefit Highlights / Bento Cards */}
      <motion.div
        variants={itemVariants}
        className="mt-28 w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
      >
        {cards.map((card, idx) => {
          const CardIcon = card.icon;
          return (
            <div
              key={idx}
              className={`interactive-trigger ${card.color} p-7 rounded-2xl border border-[#c4c8bc]/20 shadow-sm hover:-translate-y-1 transition-all duration-300 group cursor-pointer bg-[#faf6f0]/50`}
            >
              <div className="text-[#4a7c59] bg-[#faf6f0] w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-sm">
                <CardIcon size={22} />
              </div>
              <h3 className="font-headline text-lg font-bold text-[#2e3230] mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-[#5e5548] leading-relaxed opacity-90">
                {card.desc}
              </p>
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
