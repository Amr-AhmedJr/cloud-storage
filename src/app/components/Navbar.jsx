'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cloud, Menu, X, Home, BookOpen, Award, CheckSquare } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // قمنا بتخزين المكون نفسه (Icon Component) بدلاً من تمرير عنصر JSX جاهز، لنتحكم في الـ className بحرية
  const navItems = [
    { name: 'الرئيسية', href: '/', icon: Home },
    { name: 'المحتوى والدروس', href: '/content', icon: BookOpen },
    { name: 'الاختبارات', href: '/quizzes', icon: Award },
    { name: 'النتيجة', href: '/result', icon: CheckSquare },
  ];

  return (
    <nav className="fixed top-4 left-4 right-4 z-50 max-w-7xl mx-auto origin-top transition-all duration-300">
      {/* الشريط الرئيسي */}
      <div className="glass-panel rounded-3xl shadow-lg border border-white/40 backdrop-blur-md px-4 sm:px-6 py-4 bg-white/70">
        <div className="flex items-center justify-between">
          
          {/* الشعار - Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2.5 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl text-white shadow-md shadow-blue-100 transition-transform duration-300 group-hover:scale-105">
              <Cloud className="w-5 h-5 animate-pulse" />
            </div>
            <span className="text-lg font-black text-slate-800 tracking-tight">
              سحابة <span className="text-gradient-primary">المعرفة</span>
            </span>
          </Link>

          {/* شاشات الكمبيوتر - Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon; // استدعاء المكون كـ باسكال كيس ليتم رندرتها بشكل صحيح
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold smooth-transition ${
                    isActive
                      ? 'bg-gradient-to-l from-blue-500 to-blue-600 text-white shadow-md shadow-blue-100'
                      : 'text-slate-600 hover:bg-white/80 hover:text-blue-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* زر الهاتف التفاعلي مع تأثير التحويل الدوراني اللطيف */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-2xl bg-white/80 border border-slate-200/60 text-slate-700 hover:bg-white active:scale-95 transition-all duration-200 shadow-sm"
              aria-label="Toggle Menu"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                {isOpen ? (
                  <X className="w-5 h-5 transform rotate-0 transition-transform duration-300" />
                ) : (
                  <Menu className="w-5 h-5 transform rotate-0 transition-transform duration-300" />
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الهاتف المحمول التفاعلية بالكامل مع انيميشن فتح زجاجي سلس */}
      <div
        className={`md:hidden mt-2 px-1 transition-all duration-300 ease-out origin-top ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 -translate-y-4 pointer-events-none absolute left-0 right-0'
        }`}
      >
        <div className="glass-panel rounded-3xl p-3 border border-white/50 shadow-xl space-y-1.5 bg-white/80 backdrop-blur-xl">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-200 active:scale-[0.99] ${
                  isActive
                    ? 'bg-gradient-to-l from-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:bg-white/60 hover:text-blue-600 active:bg-slate-100'
                }`}
              >
                <div className={`p-2 rounded-xl transition-colors duration-200 ${
                  isActive ? 'text-white bg-white/10' : 'text-slate-400 bg-slate-100/80 group-hover:text-blue-500'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="tracking-wide">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}