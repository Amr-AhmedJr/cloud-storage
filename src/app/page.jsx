'use client';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Link from 'next/link';
import { 
  Cloud, 
  ShieldCheck, 
  Zap, 
  Users, 
  HardDrive, 
  ArrowLeft, 
  Laptop, 
  Smartphone, 
  Share2, 
  Lock, 
  FolderSync, 
  CheckCircle2 
} from 'lucide-react';

export default function Home() {
  const services = [
    {
      name: 'Google Drive',
      company: 'شركة جوجل',
      desc: 'يمنحك 15 جيجابايت مجانًا، ويمتاز بالقدرة العالية على تحرير المستندات والملفات بشكل جماعي مع زملائك ومعلميك في نفس الوقت.',
      color: 'from-amber-400 to-emerald-500',
    },
    {
      name: 'Microsoft OneDrive',
      company: 'شركة مايكروسوفت',
      desc: 'مدمج بشكل أساسي في نظام تشغيل ويندوز، ويوفر بيئة مثالية لحفظ الملفات المدرسية وتكاملًا تامًا مع برامج أوفيس التعليمية.',
      color: 'from-blue-500 to-sky-400',
    },
    {
      name: 'Apple iCloud',
      company: 'شركة أبل',
      desc: 'مخصص لأجهزة آيفون، آيباد، وماك. يقوم بنسخ الصور والمستندات والإعدادات تلقائيًا لضمان عدم ضياعها عند تبديل الأجهزة.',
      color: 'from-purple-500 to-pink-400',
    }
  ];

  const features = [
    {
      title: 'الوصول من أي مكان وفي أي وقت',
      desc: 'لا تحتاج لحمل فلاشة (USB) معك؛ ملفاتك وواجباتك المدرسية تتبعك أينما ذهبت ومن أي جهاز متصل بالإنترنت.',
      icon: <Laptop className="w-6 h-6 text-blue-500" />
    },
    {
      title: 'أمان وحماية ضد الضياع والتلف',
      desc: 'إذا تعرض جهازك الشخصي للعطل أو الفيروسات، فإن ملفاتك تظل آمنة تمامًا على الخوادم السحابية ولا تضيع أبدًا.',
      icon: <Lock className="w-6 h-6 text-purple-500" />
    },
    {
      title: 'المزامنة التلقائية واللحظية',
      desc: 'عند تعديل أي ملف من الهاتف، يتحدث تلقائيًا على جهاز الكمبيوتر والتابلت الخاص بك دون أي تدخل منك.',
      icon: <FolderSync className="w-6 h-6 text-sky-500" />
    },
    {
      title: 'سهولة مشاركة الملفات والعمل الجماعي',
      desc: 'يمكنك إرسال رابط واجبك للمعلم مباشرة، أو التعاون مع زملائك في تصميم مشروع بحثي واحد معًا.',
      icon: <Share2 className="w-6 h-6 text-indigo-500" />
    }
  ];

  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col relative overflow-hidden">
      {/* Ambient Decorative Background Elements */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full ambient-cloud-blue -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[30%] left-[-10%] w-[600px] h-[600px] rounded-full ambient-cloud-purple -z-10" />

      <Navbar />

      <main className="flex-grow pt-28 space-y-24 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Hero Section */}
        <Hero />

        {/* Concept Section */}
        <section id="concept" className="scroll-mt-28">
          <div className="glass-panel rounded-3xl p-8 md:p-12 border border-white/60 relative overflow-hidden shadow-xs">
            <div className="absolute -left-16 -top-16 w-48 h-48 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-2xl" />
            
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold border border-blue-100/50">
                  <Cloud className="w-4 h-4" />
                  <span>مفهوم مادة الحاسب الآلي</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-800 leading-tight">
                  ما هو التخزين السحابي (Cloud Storage)؟
                </h2>
                <p className="text-slate-600 leading-relaxed font-medium text-sm sm:text-base">
                  هو نموذج لتخزين البيانات عبر الإنترنت، حيث يتم حفظ ملفاتك الرقمية وصورك ومستنداتك التعليمية على أجهزة كمبيوتر ضخمة وبعيدة تُسمى <span className="text-blue-500 font-bold">"الخوادم - Servers"</span> تديرها شركات عالمية متخصصة، بدلاً من حفظها على الذاكرة المحلية لجهازك الشخصي.
                </p>
                <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100/30 flex items-start gap-3">
                  <div className="p-2 bg-purple-500 text-white rounded-xl shrink-0">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 mb-1">الفرق الجوهري للطلاب:</h4>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                      التخزين المحلي يتطلب وجود الجهاز معك ماديًا ويتعرض للتلف والضياع، بينما التخزين السحابي يحفظ بياناتك في فضاء الإنترنت الآمن لتصل إليها بكلمة مرورك من أي مكان.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="p-5 bg-white/60 rounded-2xl border border-slate-100 text-center space-y-2">
                  <Smartphone className="w-8 h-8 text-blue-400 mx-auto animate-float-cloud" />
                  <span className="block text-sm font-bold text-slate-700">أجهزة ذكية</span>
                </div>
                <div className="p-5 bg-white/60 rounded-2xl border border-slate-100 text-center space-y-2 pt-8">
                  <Cloud className="w-8 h-8 text-purple-400 mx-auto" />
                  <span className="block text-sm font-bold text-slate-700">خوادم سحابية</span>
                </div>
                <div className="p-5 bg-white/60 rounded-2xl border border-slate-100 text-center space-y-2">
                  <Zap className="w-8 h-8 text-amber-400 mx-auto" />
                  <span className="block text-sm font-bold text-slate-700">سرعة معالجة</span>
                </div>
                <div className="p-5 bg-white/60 rounded-2xl border border-slate-100 text-center space-y-2 pt-8">
                  <Users className="w-8 h-8 text-emerald-400 mx-auto animate-float-cloud" />
                  <span className="block text-sm font-bold text-slate-700">عمل جماعي</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800">مميزات التخزين السحابي</h2>
            <p className="text-xs sm:text-sm text-slate-400 font-bold">لماذا نعتمد على التقنيات السحابية في التعليم العصري؟</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feat, index) => (
              <div key={index} className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/50 flex gap-5 items-start">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 shadow-2xs shrink-0 text-slate-700">
                  {feat.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-800">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services / Examples Section */}
        <section id="services" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800">أشهر مقدمي الخدمات السحابية</h2>
            <p className="text-xs sm:text-sm text-slate-400 font-bold">أدوات رقمية نستخدمها في حياتنا الدراسية واليومية</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/60 flex flex-col justify-between group h-full">
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} p-0.5 flex items-center justify-center text-white shadow-xs`}>
                    <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-slate-800 font-black text-lg group-hover:bg-transparent group-hover:text-white smooth-transition">
                      {index + 1}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-blue-500">{service.company}</span>
                    <h3 className="text-lg font-extrabold text-slate-800">{service.name}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
                    {service.desc}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100/50 flex items-center gap-1.5 text-xs font-bold text-slate-400 group-hover:text-blue-500 smooth-transition">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>معتمد في المناهج المدرسية</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-8">
          <div className="rounded-3xl bg-gradient-to-l from-blue-600 to-purple-600 p-8 md:p-12 text-white text-center relative overflow-hidden shadow-xl shadow-blue-100 border border-blue-500/20">
            <div className="absolute top-[-50%] right-[-10%] w-[350px] h-[350px] rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute bottom-[-40%] left-[-5%] w-[250px] h-[250px] rounded-full bg-purple-400/20 blur-xl pointer-events-none" />
            
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <div className="p-3 bg-white/10 rounded-2xl inline-block backdrop-blur-md animate-float-cloud">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight">
                جاهز لاختبار معلوماتك وتحدي السحابة؟
              </h2>
              <p className="text-sm sm:text-base text-blue-100 font-medium max-w-lg mx-auto leading-relaxed">
                بعد تصفحك للمفاهيم الأساسية، يمكنك الآن الدخول مباشرة إلى الاختبار التفاعلي وقياس مستوى استيعابك للمادة التعليمية والحصول على نتيجتك فورًا.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/quizzes"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold shadow-md hover:bg-blue-50 transition-all duration-300 hover:-translate-y-0.5"
                >
                  ابدأ الاختبار التفاعلي الآن
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <Link
                  href="/content"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-blue-700/40 border border-blue-400/40 text-white rounded-2xl font-bold hover:bg-blue-700/60 transition-all duration-300"
                >
                  مراجعة سريعة للدروس
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}