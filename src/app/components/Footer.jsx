'use client';

import { Cloud, Heart, GraduationCap, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full mt-auto border-t border-slate-100 bg-white/40 backdrop-blur-md py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100/60 pb-6">
          {/* Right Brand Side */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-400 to-purple-400 rounded-xl text-white shadow-xs">
              <Cloud className="w-4 h-4" />
            </div>
            <div className="text-right">
              <span className="block text-sm font-black text-slate-800">سحابة المعرفة</span>
              <span className="block text-[11px] font-bold text-slate-400">المنصة التفاعلية لمادة الحاسب الآلي</span>
            </div>
          </div>

          {/* Left Quick Structural Integrity Chips */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-500">
              <GraduationCap className="w-3.5 h-3.5 text-blue-500" />
              <span>المرحلة الإعدادية</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-500" />
              <span>آمن 100%</span>
            </div>
          </div>
        </div>

        {/* Bottom Rights and Metadata Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-right">
          <p className="text-xs font-bold text-slate-400 flex items-center justify-center md:justify-start gap-1">
            <span>تم التطوير بكل</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
            <span>لدعم منظومة تكنولوجيا التعليم والطلاب</span>
          </p>
          <span className="text-[11px] font-bold text-slate-400 tracking-wide">
            جميع الحقوق محفوظة للمنصة التعليمية © {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}