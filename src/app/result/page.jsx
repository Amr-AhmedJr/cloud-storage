'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Trophy, 
  RotateCcw, 
  Home, 
  Award, 
  CheckCircle, 
  XCircle, 
  Sparkles, 
  Percent 
} from 'lucide-react';

export default function ResultPage() {
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(5);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Retrieve data from sessionStorage saved in the quizzes page
    const savedScore = sessionStorage.getItem('quiz_score');
    const savedTotal = sessionStorage.getItem('quiz_total');

    if (savedScore !== null) setScore(parseInt(savedScore, 10));
    if (savedTotal !== null) setTotal(parseInt(savedTotal, 10));
    setLoading(false);
  }, []);

  const percentage = Math.round((score / total) * 100);
  const isPassed = percentage >= 60;

  // Adaptive encouraging messaging content config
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Blur Ambient Clouds */}
      <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] rounded-full ambient-cloud-blue -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[15%] left-[-10%] w-[450px] h-[450px] rounded-full ambient-cloud-purple -z-10" />

      <Navbar />

      <main className="flex-grow pt-28 pb-16 container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl flex flex-col justify-center">
        {/* Core Result Presentation Layout Wrapper Container */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/70 shadow-2xl relative overflow-hidden text-center space-y-8">
          
          {/* Top Dynamic Feedback Badge Header */}
          <div className="flex justify-center">
            <div className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl text-xs font-black border uppercase tracking-wider ${feedback.bg} ${feedback.color} ${feedback.border}`}>
              <Award className="w-4 h-4" />
              <span>{feedback.badge}</span>
            </div>
          </div>

          {/* Glowing Center Hero Trophy/Status Ring Icon */}
          <div className="relative flex justify-center">
            {isPassed && <Sparkles className="absolute top-0 right-1/4 text-amber-400 w-6 h-6 animate-bounce" />}
            <div className={`p-6 rounded-full border shadow-xl transition-transform duration-500 hover:scale-105 relative ${
              isPassed 
                ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 text-amber-500 shadow-amber-100/40' 
                : 'bg-gradient-to-br from-slate-50 to-blue-50 border-slate-200 text-slate-400 shadow-slate-100'
            }`}>
              {isPassed ? <Trophy className="w-16 h-16 animate-pulse-slow" /> : <XCircle className="w-16 h-16 text-rose-400" />}
            </div>
          </div>

          {/* Scoring Analytical Overview Metrics Cards Display Row */}
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            {/* Total Numerical Score Panel */}
            <div className="bg-white/60 backdrop-blur-xs p-4 rounded-2xl border border-slate-100/80 shadow-2xs">
              <span className="block text-[11px] font-black text-slate-400 mb-1">الدرجة المحققة</span>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-2xl font-black text-slate-800">{score}</span>
                <span className="text-xs font-bold text-slate-400">/ {total}</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 block mt-1">أسئلة صحيحة</span>
            </div>

            {/* Percentage Conversion Analytics Panel */}
            <div className="bg-white/60 backdrop-blur-xs p-4 rounded-2xl border border-slate-100/80 shadow-2xs">
              <span className="block text-[11px] font-black text-slate-400 mb-1">نسبة النجاح</span>
              <div className="flex items-center justify-center gap-0.5">
                <span className={`text-2xl font-black ${isPassed ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {percentage}
                </span>
                <Percent className={`w-4 h-4 ${isPassed ? 'text-emerald-400' : 'text-rose-400'}`} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 block mt-1">إجمالي التقييم</span>
            </div>
          </div>

          {/* Motivational Interactive Explanation Messages */}
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-lg sm:text-xl font-black text-slate-800">
              {feedback.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
              {feedback.desc}
            </p>
          </div>

          {/* Controller Actions Nav Buttons Group */}
          <div className="pt-6 border-t border-slate-100/60 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link 
              href="/quizzes"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-l from-blue-500 to-blue-600 text-white text-xs font-black rounded-2xl shadow-md shadow-blue-100 hover:opacity-95 smooth-transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة محاولة الاختبار</span>
            </Link>

            <Link 
              href="/"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-slate-200 text-slate-600 text-xs font-black rounded-2xl hover:bg-slate-50 hover:text-slate-800 smooth-transition shadow-2xs cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>العودة للرئيسية</span>
            </Link>
          </div>

          {/* Micro Footer Inside Card */}
          <div className="text-[10px] font-bold text-slate-400 flex items-center justify-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>تم تسجيل النتيجة وتحديث ملف الطالب التكنولوجي بنجاح</span>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}