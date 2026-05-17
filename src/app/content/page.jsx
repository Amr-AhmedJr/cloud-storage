'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LessonCard from '../components/LessonCard';
import { 
  Cloud, 
  ShieldCheck, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  Eye, 
  Lock, 
  Server, 
  FileText, 
  ArrowLeft 
} from 'lucide-react';

export default function ContentPage() {
  const lessonsData = [
    {
      id: "concept",
      title: "ما هو التخزين السحابي؟",
      icon: <Cloud className="w-6 h-6 text-blue-500" />,
      description: "المفهوم الأساسي للتقنية والفرق بين التخزين المحلي والسحابي لطلاب الحاسب الآلي.",
      details: "التخزين السحابي (Cloud Storage) هو تكنولوجيا متطورة تتيح لك حفظ ملفاتك الرقمية (نصوص، صور، فيديوهات، واجبات مدرسية) على أجهزة كمبيوتر عملاقة وبعيدة تسمى الخوادم (Servers). يتم الوصول إلى هذه الملفات وإدارتها بالكامل عبر شبكة الإنترنت من أي مكان في العالم، بدلاً من الاعتماد على الأقراص الصلبة المحلية أو ذاكرة الفلاش التقليدية.",
      points: [
        "البيانات لا تُحفظ على جهازك بل على خوادم الشركات المستضيفة.",
        "الإنترنت هو الجسر الأساسي للوصول إلى ملفاتك السحابية.",
        "توفر لك الشركات مساحات تخزينية مجانية ضخمة عند التسجيل لأول مرة."
      ]
    },
    {
      id: "advantages",
      title: "مميزات السحابة الإلكترونية",
      icon: <Sparkles className="w-6 h-6 text-purple-500" />,
      description: "أبرز الفوائد التكنولوجية التي جعلت العالم يتجه للاعتماد على التخزين السحابي.",
      details: "يقدم التخزين السحابي حلولاً مذهلة للمشكلات التقليدية للتخزين. أهم هذه المزايا هي المزامنة الفورية (Syncing)، حيث يتم تحديث أي تعديل للملف تلقائياً على كافة أجهزتك المتصلة بالحساب. بالإضافة إلى سهولة المشاركة الفورية للملفات برابط مباشر، وتوفير المساحة الداخلية للهواتف وأجهزة الكمبيوتر بشكل ملحوظ.",
      points: [
        "الوصول للملفات من أي جهاز (تابلت، هاتف، كمبيوتر) وفي أي وقت.",
        "النسخ الاحتياطي التلقائي الذي يمنع ضياع الملفات عند تلف جهازك الخاص.",
        "العمل الجماعي المشترك؛ حيث يمكن لعدة طلاب تحرير ملف واحد معاً بنفس اللحظة."
      ]
    },
    {
      id: "disadvantages",
      title: "العيوب والتحديات",
      icon: <AlertTriangle className="w-6 h-6 text-rose-500" />,
      description: "نظرة موضوعية على التحديات والمشكلات التي قد تواجه مستخدمي التخزين السحابي.",
      details: "على الرغم من المزايا الهائلة، إلا أن التخزين السحابي يواجه بعض التحديات التقنية التي يجب على الطلاب معرفتها. الاعتماد الكلي على جودة وسرعة الاتصال بالإنترنت يعد العيب الأكبر، حيث يصعب الوصول للملفات الكبيرة في حال انقطاع الشبكة، بالإضافة إلى التكلفة الإضافية التي تفرضها الشركات عند الرغبة في زيادة المساحة التخزينية الضخمة.",
      points: [
        "يتطلب اتصالاً مستمراً وبسرعة مناسبة بشبكة الإنترنت للوصول للملفات.",
        "مخاطر الخصوصية في حال اختيار كلمات مرور ضعيفة أو استخدام شبكات عامة غير آمنة.",
        "سعات التخزين المجانية محدودة، وتطلب الشركات رسوماً شهرية للمساحات العملاقة."
      ]
    },
    {
      id: "uses",
      title: "الاستخدامات في التعليم والحياة",
      icon: <Server className="w-6 h-6 text-sky-500" />,
      description: "كيف يستفيد طالب المرحلة الإعدادية من هذه التقنية في حياته الدراسية اليومية؟",
      details: "تتعدد استخدامات التخزين السحابي في البيئة التعليمية الحديثة. يستخدمه الطلاب لرفع الأبحاث المدرسية والواجبات المنزلية لمشاركتها مع المعلمين مباشرة. كما تٌعتبر السحابة المستودع الرقمي المثالي لحفظ الكتب الإلكترونية، المذكرات، الشروحات المرئية، والمشاريع البرمجية لضمان تنظيمها والوصول السريع إليها دون تكدس ملفات الجهاز.",
      points: [
        "حفظ المشاريع والأبحاث المدرسية بصيغة رقمية منظمة وسهلة الاستدعاء.",
        "مشاركة روابط الواجبات المدرسية مع المعلمين لتقييمها فورياً وبدون طباعة ورقية.",
        "إنشاء مكتبة تعليمية خاصة تضم المستندات الدراسية والملفات المرئية طوال العام."
      ]
    },
    {
      id: "security",
      title: "الأمان وحماية الخصوصية",
      icon: <Lock className="w-6 h-6 text-emerald-500" />,
      description: "كيف تحافظ على ملفاتك الشخصية والدراسية آمنة داخل الفضاء السحابي؟",
      details: "تستخدم الشركات السحابية الكبرى تقنيات تشفير بالغة التعقيد (Encryption) لحماية بيانات المستخدمين من الاختراق والسرقة. ومع ذلك، يقع الجزء الأكبر من المسؤولية الأمنية على عاتق الطالب؛ من خلال اتباع إرشادات الأمن السيبراني الأساسية مثل اختيار كلمات مرور قوية ومعقدة، وتفعيل ميزة التحقق الثنائي، وتجنب فتح الحساب من أجهزة عامة.",
      points: [
        "البيانات تُشفر أثناء نقلها وتخزينها على الخوادم لضمان سريتها التامة.",
        "ضرورة استخدام ميزة التحقق بخطوتين (2FA) لمنع الدخول غير المصرح به للحساب.",
        "الحذر التام من مشاركة روابط الملفات الحساسة الصلاحية مع أشخاص مجهولين."
      ]
    }
  ];

  const [activeLesson, setActiveLesson] = useState(lessonsData[0]);

  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Light Background Clouds */}
      <div className="absolute top-[15%] right-[-10%] w-[450px] h-[450px] rounded-full ambient-cloud-blue -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full ambient-cloud-purple -z-10" />

      <Navbar />

      <main className="flex-grow pt-28 pb-16 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Header Info Container */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-100 pb-8 mb-10">
          <div className="space-y-2 text-right">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold border border-blue-100/40">
              <FileText className="w-3.5 h-3.5" />
              <span>منهج تكنولوجيا المعلومات والاتصالات</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
              المحتوى العلمي التفاعلي
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-bold">
              تصفح الأقسام التعليمية المعتمدة بتركيز لتأهيلك للاختبار النهائي بنجاح.
            </p>
          </div>
        </div>

        {/* Core Layout Content Split Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Right Sidebar: Navigation Cards */}
          <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
            <span className="block text-xs font-black text-slate-400 pr-2 mb-1 uppercase tracking-wider">
              فهرس موضوعات السحابة
            </span>
            <div className="space-y-3.5">
              {lessonsData.map((lesson, idx) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  index={idx}
                  isSelected={activeLesson.id === lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                />
              ))}
            </div>
          </div>

          {/* Left Block: Dynamic Premium Detailed View Document */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-white/70 relative overflow-hidden min-h-[500px] flex flex-col justify-between">
              {/* Internal Decorative Overlay Graphic */}
              <div className="absolute top-[-10%] left-[-10%] w-56 h-56 rounded-full bg-purple-100/30 blur-2xl pointer-events-none -z-10" />
              
              <div className="space-y-6">
                {/* Header Header inside Document */}
                <div className="flex items-center gap-4 border-b border-slate-100/80 pb-5">
                  <div className="p-3.5 bg-gradient-to-br from-blue-50 to-purple-50 border border-white rounded-2xl shadow-2xs text-slate-700">
                    {activeLesson.icon}
                  </div>
                  <div className="space-y-0.5 text-right">
                    <span className="text-[11px] font-black text-blue-500 uppercase">القسم الدراسي الفعال</span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-800">{activeLesson.title}</h2>
                  </div>
                </div>

                {/* Main Text Presentation Box */}
                <div className="space-y-3 text-right">
                  <h3 className="text-xs font-black text-slate-400 flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-blue-400" />
                    الشرح التفصيلي للمفهوم:
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-semibold bg-white/50 p-5 rounded-2xl border border-slate-50 shadow-2xs">
                    {activeLesson.details}
                  </p>
                </div>

                {/* Bullet Highlights Grid */}
                <div className="space-y-3 text-right pt-2">
                  <h3 className="text-xs font-black text-purple-500 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-purple-400" />
                    نقاط أساسية للفهم والامتحانات:
                  </h3>
                  <div className="grid gap-3">
                    {activeLesson.points.map((point, index) => (
                      <div 
                        key={index} 
                        className="flex items-start gap-3 bg-slate-50/40 p-4 rounded-xl border border-slate-100/60 transition-all hover:bg-slate-50/80"
                      >
                        <span className="w-6 h-6 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-xs font-black text-purple-500 shadow-2xs shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-500 font-bold leading-relaxed">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Quick Decorative Reminder bar */}
              <div className="mt-8 pt-4 border-t border-slate-100/60 flex items-center justify-between text-[11px] font-black text-slate-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>منصة سحابة المعرفة المعتمدة للطلاب</span>
                </div>
                <span>حاسب آلي إعدادي</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}