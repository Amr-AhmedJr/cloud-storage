'use client';

import { HelpCircle } from 'lucide-react';

export default function QuizCard({ 
  question, 
  options, 
  selectedAnswer, 
  onSelectOption, 
  questionNumber, 
  totalQuestions 
}) {
  const optionLetters = ['أ', 'ب', 'ج', 'د'];

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/60 shadow-lg relative overflow-hidden bg-white/70 backdrop-blur-xl">
      {/* Decorative Internal Glow Accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-bl-full pointer-events-none" />

      {/* Card Header Info */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
        <div className="p-2.5 bg-blue-50 text-blue-500 rounded-xl border border-blue-100/40 shrink-0">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div className="space-y-0.5 text-right">
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-wider block">
            السؤال {questionNumber} من {totalQuestions}
          </span>
          <h2 className="text-base sm:text-lg font-black text-slate-800 leading-relaxed">
            {question}
          </h2>
        </div>
      </div>

      {/* Interactive Options Group Stack */}
      <div className="grid gap-3">
        {options.map((option, index) => {
          const isSelected = selectedAnswer === option;

          return (
            <button
              key={index}
              onClick={() => onSelectOption(option)}
              className={`w-full text-right p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-4 group ${
                isSelected
                  ? 'bg-gradient-to-l from-blue-500/5 to-blue-600/5 border-blue-500 shadow-xs shadow-blue-100/40 scale-[1.005]'
                  : 'bg-white/60 border-slate-100/80 text-slate-600 hover:bg-white hover:border-slate-200 hover:shadow-xs'
              }`}
            >
              {/* Option Index Letter Indicator */}
              <span
                className={`w-7 h-7 rounded-xl border flex items-center justify-center text-xs font-black transition-all duration-200 shrink-0 ${
                  isSelected
                    ? 'bg-blue-500 border-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 border-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 group-hover:border-blue-100'
                }`}
              >
                {optionLetters[index]}
              </span>

              {/* Option Text Label */}
              <p
                className={`text-xs sm:text-sm font-bold transition-colors leading-relaxed ${
                  isSelected ? 'text-blue-600' : 'text-slate-600 group-hover:text-slate-800'
                }`}
              >
                {option}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}