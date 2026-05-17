'use client';

import { ChevronLeft } from 'lucide-react';

export default function LessonCard({ lesson, index, isSelected, onClick }) {
  const { title, description, icon } = lesson;

  return (
    <button
      onClick={onClick}
      className={`w-full text-right p-4 rounded-3xl border transition-all duration-300 relative overflow-hidden group cursor-pointer flex items-center justify-between gap-4 ${
        isSelected
          ? 'glass-panel border-blue-400/60 shadow-md shadow-blue-100/50 bg-white/90 scale-[1.01]'
          : 'bg-white/40 backdrop-blur-md border-white/50 shadow-xs hover:bg-white/70 hover:border-white/80 hover:shadow-sm hover:scale-[1.005]'
      }`}
    >
      {/* Decorative Index Background Bubble */}
      <span className="absolute -top-3 -left-3 text-7xl font-black text-slate-100/20 select-none tracking-tighter group-hover:text-slate-100/40 transition-colors duration-300">
        0{index + 1}
      </span>

      <div className="flex items-center gap-4 relative z-10">
        {/* Dynamic Glowing Icon Container */}
        <div
          className={`p-3 rounded-2xl border transition-all duration-300 group-hover:scale-105 shrink-0 ${
            isSelected
              ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200/50 text-blue-600 shadow-xs'
              : 'bg-white/80 border-slate-100 text-slate-600'
          }`}
        >
          {icon}
        </div>

        {/* Text Details Section */}
        <div className="space-y-1">
          <h3
            className={`text-sm font-black transition-colors duration-200 ${
              isSelected ? 'text-blue-600' : 'text-slate-700 group-hover:text-blue-500'
            }`}
          >
            {title}
          </h3>
          <p className="text-xs font-bold text-slate-400 line-clamp-1 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Left Indicative Navigation Action Arrow */}
      <div
        className={`p-1.5 rounded-xl transition-all duration-300 shrink-0 relative z-10 ${
          isSelected
            ? 'bg-blue-500 text-white translate-x-0 shadow-xs'
            : 'bg-slate-50 border border-slate-100 text-slate-400 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
      </div>
    </button>
  );
}