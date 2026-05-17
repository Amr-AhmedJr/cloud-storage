'use client';

import { Award, Trophy, XCircle, Percent, CheckCircle2 } from 'lucide-react';

export default function ResultCard({ score, total }) {
  const percentage = Math.round((score / total) * 100);
  const isPassed = percentage >= 60;

  const feedback = isPassed
    ? {
        title: "أحسنت صنعاً! إنجاز رائع",
        desc: "لقد تخطيت اختبار التخزين السحابي بنجاح مبهر. أنت الآن جاهز لتوظيف هذه التقنيات الحديثة في مشاريعك التعليمية ودراستك بكفاءة عالية.",
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        border: "border-emerald-100",
        badge: "ممتاز"
      }
    : {
        title: "محاولة جيدة! يمكنك الأفضل",
        desc: "لم تحقق درجة النجاح المطلوبة هذه المرة، ولكن الخطأ هو أول خطوة في طريق التعلم الصحيح. راجع أقسام الشرح والمحتوى بتركيز وأعد التقييم مرة أخرى.",
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        border: "border-amber-100",
        badge: "بحاجة للمراجعة"
      };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/60 shadow-xl relative overflow-hidden text-center space-y-6 bg-white/70 backdrop-blur-xl">
      {/* Top Status Badge */}
      <div className="flex justify-center">
        <div className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl text-xs font-black border uppercase tracking-wider ${feedback.bg} ${feedback.color} ${feedback.border}`}>
          <Award className="w-4 h-4" />
          <span>{feedback.badge}</span>
        </div>
      </div>

      {/* Center Dynamic Icon State */}
      <div className="relative flex justify-center">
        <div className={`p-5 rounded-full border shadow-lg relative ${
          isPassed 
            ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 text-amber-500' 
            : 'bg-gradient-to-br from-slate-50 to-blue-50 border-slate-200 text-slate-400'
        }`}>
          {isPassed ? <Trophy className="w-12 h-12" /> : <XCircle className="w-12 h-12 text-rose-400" />}
        </div>
      </div>

      {/* Progress Bar & Percentage display */}
      <div className="space-y-2 max-w-sm mx-auto">
        <div className="flex items-center justify-between text-xs font-black text-slate-400 px-1">
          <span>تقدم النتيجة الشاملة</span>
          <div className="flex items-center gap-0.5">
            <span className={isPassed ? 'text-emerald-500' : 'text-rose-500'}>{percentage}</span>
            <Percent className="w-3 h-3" />
          </div>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full relative overflow-hidden border border-slate-50">
          <div 
            className={`absolute top-0 bottom-0 right-0 rounded-full transition-all duration-1000 ${
              isPassed ? 'bg-gradient-to-l from-emerald-400 to-teal-500' : 'bg-gradient-to-l from-rose-400 to-amber-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Score Analytics Info Panel Grid */}
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-2">
        <div className="bg-white/50 border border-slate-100/80 p-3.5 rounded-2xl shadow-2xs">
          <span className="block text-[11px] font-black text-slate-400 mb-0.5">الدرجة المحققة</span>
          <div className="flex items-baseline justify-center gap-0.5">
            <span className="text-xl font-black text-slate-800">{score}</span>
            <span className="text-xs font-bold text-slate-400">/ {total}</span>
          </div>
        </div>

        <div className="bg-white/50 border border-slate-100/80 p-3.5 rounded-2xl shadow-2xs">
          <span className="block text-[11px] font-black text-slate-400 mb-0.5">الحالة التعليمية</span>
          <span className={`text-xs font-black block mt-1.5 ${isPassed ? 'text-emerald-500' : 'text-rose-500'}`}>
            {isPassed ? 'مؤهل للمستوى التالي' : 'إعادة المحاولة مطلوبة'}
          </span>
        </div>
      </div>

      {/* Encouraging Feedback Messages Block */}
      <div className="space-y-1.5 max-w-md mx-auto border-t border-slate-100/60 pt-4">
        <h3 className="text-base font-black text-slate-800">{feedback.title}</h3>
        <p className="text-xs text-slate-500 font-bold leading-relaxed">{feedback.desc}</p>
      </div>

      {/* Internal Security Badge */}
      <div className="text-[10px] font-bold text-slate-400 flex items-center justify-center gap-1.5 pt-2">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        <span>تم تسجيل وتوثيق تقييم الحاسب الآلي بنجاح</span>
      </div>
    </div>
  );
}