import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'تعلم التخزين السحابي | المنصة التعليمية التفاعلية',
    template: '%s | تعلم التخزين السحابي'
  },
  description: 'منصة تعليمية ذكية ومبسطة لتدريس مفاهيم التخزين السحابي والحاسب الآلي لطلاب المرحلة الإعدادية بأسلوب تفاعلي عصري وممتع.',
  keywords: ['التخزين السحابي', 'حاسب آلي', 'المرحلة الإعدادية', 'تعليم تفاعلي', 'سحابة المعرفة', 'دروس كمبيوتر'],
  authors: [{ name: 'تكنولوجيا التعليم' }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen bg-slate-50 flex flex-col relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}