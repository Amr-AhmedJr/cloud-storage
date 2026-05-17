'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { questions } from './questions';
import { 
  ArrowLeft, 
  HelpCircle, 
  Award, 
  CheckCircle2, 
  ChevronLeft, 
  Sparkles, 
  Timer, 
  FileQuestion 
} from 'lucide-react';

export default function QuizzesPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const totalQuestions = questions.length;
  const currentQuestionData = questions[currentStep];
  const progressPercentage = ((currentStep + 1) / totalQuestions) * 100;

  const handleOptionSelect = (option) => {
    setSelectedAnswer(option);
  };

  const handleNextStep = () => {
    let currentScore = score;
    if (selectedAnswer === currentQuestionData.answer) {
      currentScore += 1;
      setScore(currentScore);
    }

    if (currentStep + 1 < totalQuestions) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
    } else {
      // Save results to sessionStorage for retrieval in results page
      sessionStorage.setItem('quiz_score', currentScore.toString());
      sessionStorage.setItem('quiz_total', totalQuestions.toString());
      router.push('/result');
    }
  };

  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Blur Background Gradients */}
      <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] rounded-full ambient-cloud-blue -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[15%] right-[-10%] w-[450px] h-[450px] rounded-full ambient-cloud-purple -z-10" />

      <Navbar />

      <main className="flex-grow pt-28 pb-16 container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl flex flex-col justify-center">
        {/* Header Metadata Container */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-600 rounded-xl text-xs font-black border border-purple-100/30">
            <Award className="w-3.5 h-3.5" />
            <span>التقييم الدوري الشامل</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800">اختبر معلوماتك السحابية</h1>
          <p className="text-xs sm:text-sm text-slate-400 font-bold max-w-md mx-auto">
            أجب عن الأسئلة بدقة لقياس مدى استيعابك لمفاهيم وحدة التخزين السحابية المعتمدة.
          </p>
        </div>

        {/* Core Multi-step Dynamic Interactive Quiz Card Wrapper */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-white/70 relative overflow-hidden">
          {/* Top Operational Status Header Row */}
          <div className="flex items-center justify-between gap-4 border-b border-slate-100/80 pb-4 mb-6 text-xs font-black text-slate-400">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl">
              <FileQuestion className="w-4 h-4 text-blue-500" />
              <span>السؤال {currentStep + 1} من {totalQuestions}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl">
              <Timer className="w-4 h-4 text-purple-500 animate-spin-slow" />
              <span>غير مؤقت</span>
            </div>
          </div>

          {/* Core Dynamic Custom Visual Progress Track Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full mb-8 relative overflow-hidden">
            <div 
              className="absolute top-0 bottom-0 right-0 bg-gradient-to-l from-blue-500 to-purple-500 rounded-full smooth-transition shadow-xs shadow-blue-200"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Quiz Question Body Component Content Block */}
          <div className="space-y-6">
            <div className="space-y-2 text-right">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-wider block">نص السؤال الحالي</span>
              <h2 className="text-base sm:text-lg font-black text-slate-800 leading-relaxed">
                {currentQuestionData.question}
              </h2>
            </div>

            {/* Options Interactive Answer Cards Stack */}
            <div className="grid gap-3 pt-2">
              {currentQuestionData.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const letterOptions = ['أ', 'ب', 'ج', 'د'];
                
                return (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(option)}
                    className={`w-full text-right p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-4 group ${
                      isSelected
                        ? 'bg-gradient-to-l from-blue-500/5 to-blue-600/5 border-blue-500 shadow-xs shadow-blue-100/40 scale-[1.005]'
                        : 'bg-white/50 border-slate-100 text-slate-600 hover:bg-white hover:border-slate-200 hover:shadow-xs'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-xl border flex items-center justify-center text-xs font-black transition-all duration-200 ${
                      isSelected
                        ? 'bg-blue-500 border-blue-600 text-white shadow-xs'
                        : 'bg-slate-50 border-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 group-hover:border-blue-100'
                    }`}>
                      {letterOptions[index]}
                    </span>
                    <p className={`text-xs sm:text-sm font-bold transition-colors ${
                      isSelected ? 'text-blue-600' : 'text-slate-600 group-hover:text-slate-800'
                    }`}>
                      {option}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Functional Controller Row Action Button */}
          <div className="mt-8 pt-5 border-t border-slate-100/60 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>يتم حفظ تقدمك تلقائياً</span>
            </div>
            
            <button
              onClick={handleNextStep}
              disabled={!selectedAnswer}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black tracking-wide smooth-transition shadow-md ${
                selectedAnswer
                  ? 'bg-gradient-to-l from-blue-500 to-blue-600 text-white shadow-blue-100 cursor-pointer hover:opacity-95'
                  : 'bg-slate-100 border border-slate-200 text-slate-400 shadow-none cursor-not-allowed'
              }`}
            >
              <span>{currentStep + 1 === totalQuestions ? 'إنهاء الاختبار وعرض النتيجة' : 'السؤال التالي'}</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}