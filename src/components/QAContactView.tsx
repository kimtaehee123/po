import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Mail, PlusCircle, ArrowUp, MessageSquare, Send } from 'lucide-react';
import { QA_LIST, FINAL_THANK_YOU_IMG } from '../data';

interface QAProps {
  onRestart: () => void;
}

export default function QAContactView({ onRestart }: QAProps) {
  const [copied, setCopied] = useState(false);
  const emailAddr = '20266609@glab.hallym.ac.kr';

  const handleCopy = () => {
    navigator.clipboard.writeText(emailAddr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 md:px-6">
      {/* Title block inside workspace standard header layout */}
      <div className="text-center mb-10 mt-4">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#4a7c59] mb-2 tracking-tight">
          자주 묻는 질문
        </h2>
        <p className="text-xs text-[#74796e] font-sans uppercase tracking-widest font-bold">
          저에게 질문을 해주세요.
        </p>
      </div>

      {/* iMessage Scroll Chat feed */}
      <div className="flex-1 bg-[#f5f1ea]/50 border border-[#c4c8bc]/20 rounded-3xl p-5 md:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6 shadow-inner relative min-h-[500px]">
        {/* Date stamped */}
        <div className="flex justify-center my-2">
          <span className="bg-[#eae6de] px-4 py-1.5 rounded-full text-[#5e5548] font-bold tracking-widest text-[11px] shadow-sm uppercase">
            오늘 14:00
          </span>
        </div>

        {/* Mapped Dialogue pairs */}
        {QA_LIST.map((qa, idx) => (
          <div key={idx} className="flex flex-col gap-4 w-full">
            {/* Question Bubble (Left-aligned, gray background) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-start max-w-[85%] md:max-w-[70%]"
            >
              <div className="bg-[#eae6de] text-[#2e3230] px-5 py-3.5 rounded-2xl message-bubble-left shadow-sm border border-[#c4c8bc]/10">
                <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                  {qa.question}
                </p>
              </div>
            </motion.div>

            {/* Answer Bubble (Right-aligned, forest green background) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-col items-end self-end max-w-[85%] md:max-w-[70%]"
            >
              <div className="bg-[#4a7c59] text-white px-5 py-3.5 rounded-2xl message-bubble-right shadow-md">
                <p className="font-sans leading-relaxed text-[15px] md:text-[16px]">
                  {qa.answer}
                </p>
              </div>
            </motion.div>
          </div>
        ))}

        {/* 3. Final Farewell Bubble (Spesific layout from SCREEN_206) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-row-reverse items-end gap-3 mt-8 self-end w-full max-w-lg"
        >
          <div className="w-10 h-10 rounded-full bg-[#c8e8d0] flex-shrink-0 overflow-hidden shadow-sm border border-white">
            <img
              alt="Thank you avatar"
              className="w-full h-full object-cover"
              src={FINAL_THANK_YOU_IMG}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="bg-[#c4a66a] text-white p-5 rounded-3xl rounded-br-none shadow-md text-[14px] md:text-base leading-relaxed max-w-[80%] border border-white/10">
            <p className="font-sans leading-relaxed italic mb-1">
              방문해주셔서 감사합니다.
            </p>
            <p className="font-sans font-bold text-right pt-2 border-t border-white/20 mt-2 text-xs md:text-sm">
              김태희 올림.
            </p>
          </div>
        </motion.div>

        {/* Restart Conversion option */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center mt-10 relative z-10"
        >
          <button
            onClick={onRestart}
            className="interactive-trigger flex items-center gap-2 bg-[#4a7c59] text-white px-6 py-3.5 rounded-full font-bold shadow-md hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>자기소개부터 대화 다시 시작하기</span>
          </button>
        </motion.div>
      </div>

      {/* Under Section: Warm invitation to contact */}
      <div className="mt-14 border-t border-[#c4c8bc]/20 pt-10 text-center pb-12">
        <h3 className="font-headline text-2xl md:text-3xl font-bold text-[#4a7c59] mb-2 tracking-tight">
          또 다른 연락을 기다립니다.
        </h3>
        <p className="text-sm text-[#5e5548] mb-8 font-sans max-w-md mx-auto">
          궁금한 점이 있거나 흥미로운 제안이 있다면 언제든 편하게 아래 이메일로 연락주세요!
        </p>

        {/* Mail Copy Card */}
        <div className="inline-flex items-center gap-3 bg-white border border-[#c4c8bc]/30 px-5 py-3.5 rounded-2xl shadow-sm max-w-full overflow-hidden">
          <Mail size={18} className="text-[#4a7c59]" />
          <span className="font-sans text-[14px] md:text-base font-bold text-[#2e3230] select-all">
            {emailAddr}
          </span>
          <button
            onClick={handleCopy}
            className="interactive-trigger p-2 bg-[#eae6de]/50 hover:bg-[#c8e8d0] rounded-xl text-[#2e3230] transition-colors cursor-pointer"
          >
            {copied ? <Check size={16} className="text-[#4a7c59]" /> : <Copy size={16} />}
          </button>
        </div>
      </div>

      {/* Footer input mimicking typical view */}
      <div className="bg-[#faf6f0]/90 backdrop-blur-md px-4 py-4 border-t border-[#c4c8bc]/20 mt-4 rounded-3xl flex items-center gap-3">
        <button className="text-[#4a7c59]/70 hover:text-[#4a7c59] transition-colors p-1 cursor-not-allowed">
          <PlusCircle size={24} />
        </button>
        <div className="flex-grow bg-[#eae6de]/50 rounded-full px-5 py-3 flex items-center justify-between border border-[#c4c8bc]/20">
          <span className="text-[#4a4e4a]/60 text-sm font-sans">
            궁금한 점을 이메일 복사하기를 통해 전송해보세요.
          </span>
        </div>
        <button className="w-10 h-10 rounded-full bg-[#4a7c59] text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer">
          <ArrowUp size={18} />
        </button>
      </div>
    </div>
  );
}
