'use client';

import Link from 'next/link';
import { Cloud, ArrowLeft, Award, GraduationCap, Server, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative py-10 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden">
      {/* Decorative Blur Backgrounds specific to Hero */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl pointer-events-none -z-10" />
      
      {/* Right Side: Text & Actions (Appears on right due to RTL layout) */}
      <div className="flex-1 space-y-8 text-center lg:text-right z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 rounded-2xl text-xs font-bold border border-blue-100/50 shadow-xs animate-float-cloud">
          <GraduationCap className="w-4 h-4 text-purple-500" />
          <span>منهج تكنولوجيا المعلومات والمحاكاة الرقمية</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-800 leading-[1.25]">
          تعلم <span className="text-gradient-primary">التخزين السحابي</span> <br />
          بكل سهولة وأمان
        </h1>
        
        <p className="text-sm sm:text-base md:text-lg text-slate-500 max-w-xl mx-auto lg:mx-0 font-semibold leading-relaxed">
          اكتشف كيف تعمل السحابة الإلكترونية، واحفظ ملفاتك ومشاريعك المدرسية في فضاء رقمي آمن يسهل الوصول إليه من أي مكان وفي أي وقت دون الحاجة لوسائط تخزين تقليدية.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
          <Link
            href="/content"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-l from-blue-500 to-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all duration-300 hover:-translate-y-0.5"
          >
            ابدأ التعلم الآن
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <Link
            href="/quizzes"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 glass-panel text-purple-600 border border-purple-200/50 rounded-2xl font-bold hover:bg-purple-50 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Award className="w-5 h-5 text-purple-500" />
            ابدأ الاختبار التفاعلي
          </Link>
        </div>

        {/* Student Trust Features */}
        <div className="grid grid-cols-2 sm:flex items-center justify-center lg:justify-start gap-6 pt-4 text-slate-400 text-xs sm:text-sm font-bold">
          <div className="flex items-center gap-2 bg-white/40 px-3 py-2 rounded-xl border border-white/40">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>متوافق مع تابلت المدرسة</span>
          </div>
          <div className="flex items-center gap-2 bg-white/40 px-3 py-2 rounded-xl border border-white/40">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>شرح تفاعلي مبسط</span>
          </div>
        </div>
      </div>

      {/* Left Side: Creative Cinematic Cloud Visual Dashboard */}
      <div className="flex-1 relative w-full max-w-md lg:max-w-lg flex justify-center items-center pt-6 lg:pt-0">
        {/* Animated Background Decorative Cloud Shape */}
        <div className="absolute top-10 left-10 text-blue-200/40 animate-float-cloud">
          <Cloud className="w-24 h-24 fill-blue-50/20" />
        </div>
        <div className="absolute bottom-4 right-12 text-purple-200/30 animate-pulse-slow">
          <Cloud className="w-32 h-32 fill-purple-50/20" />
        </div>

        {/* Main UI Container Mockup */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-white/70 w-full relative z-10">
          <div className="flex items-center justify-between mb-6 border-b border-slate-100/60 pb-4">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-400/90" />
              <span className="w-3 h-3 rounded-full bg-amber-400/90" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
            </div>
            <span className="text-[11px] font-black text-slate-400 tracking-wider">CLOUD_DRIVE_ONLINE.sys</span>
          </div>

          <div className="space-y-4">
            {/* Cloud Storage Item */}
            <div className="p-4 bg-gradient-to-l from-blue-50/70 to-white/50 rounded-2xl border border-blue-100/40 flex items-center gap-4 transition-all hover:scale-[1.01]">
              <div className="p-3 bg-blue-500 text-white rounded-xl shadow-md shadow-blue-100 animate-pulse">
                <Cloud className="w-5 h-5" />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-3 bg-blue-200 rounded-full w-1/3" />
                <div className="h-2 bg-slate-200 rounded-full w-2/3" />
              </div>
            </div>

            {/* Remote Server Sync Item */}
            <div className="p-4 bg-gradient-to-l from-purple-50/70 to-white/50 rounded-2xl border border-purple-100/40 flex items-center gap-4 transition-all hover:scale-[1.01]">
              <div className="p-3 bg-purple-500 text-white rounded-xl shadow-md shadow-purple-100">
                <Server className="w-5 h-5" />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-3 bg-purple-200 rounded-full w-1/2" />
                <div className="h-2 bg-slate-200 rounded-full w-3/4" />
              </div>
            </div>
          </div>

          {/* Sizing Indicator Bar */}
          <div className="mt-8 space-y-2">
            <div className="flex justify-between text-xs text-slate-400 font-bold">
              <span>مساحة التخزين التعليمية المجانية</span>
              <span className="text-blue-500 font-extrabold">4.2 جيجابايت / 15 جيجابايت</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-50">
              <div className="bg-gradient-to-l from-blue-400 to-purple-400 h-full w-[28%] rounded-full smooth-transition" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}