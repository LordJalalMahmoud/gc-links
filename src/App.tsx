import React, { useState } from 'react';
import {
  ShoppingBag,
  Briefcase,
  Facebook,
  Instagram,
  ArrowUpLeft,
  Copy,
  Check,
  Share2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  displayUrl: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  highlight?: boolean;
}

export default function App() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState(false);

  const links: LinkItem[] = [
    {
      id: 'store',
      title: 'المتجر الإلكتروني الرسمي',
      subtitle: 'تسوق جميع منتجات جولد كلين الأصلية',
      url: 'https://g-c.store',
      displayUrl: 'g-c.store',
      icon: ShoppingBag,
      accentColor: 'from-amber-400 to-yellow-500',
      highlight: true,
    },
    {
      id: 'portfolio',
      title: 'معرض وسابقة الأعمال',
      subtitle: 'استعرض سابقة أعمالنا ومشاريعنا ونتائج خدماتنا',
      url: 'https://portfolio.g-c.store/',
      displayUrl: 'portfolio.g-c.store',
      icon: Briefcase,
      accentColor: 'from-amber-500 to-yellow-600',
    },
    {
      id: 'facebook',
      title: 'صفحة فيسبوك',
      subtitle: 'تابعنا وتواصل معنا عبر صفحتنا الرسمية',
      url: 'https://facebook.com/tooplady',
      displayUrl: 'facebook.com/tooplady',
      icon: Facebook,
      accentColor: 'from-blue-500 to-indigo-600',
    },
    {
      id: 'instagram',
      title: 'حساب انستغرام',
      subtitle: 'شاهد الفيديوهات والريلز ونتائج الاستخدام',
      url: 'https://instagram.com/gold.clean.eg',
      displayUrl: '@gold.clean.eg',
      icon: Instagram,
      accentColor: 'from-pink-500 to-rose-600',
    },
  ];

  const handleCopy = (e: React.MouseEvent, url: string, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSharePage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Gold Clean | روابط جولد كلين',
          text: 'جميع الروابط الرسمية لشركة جولد كلين',
          url: window.location.href,
        });
      } catch {
        // cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareFeedback(true);
      setTimeout(() => setShareFeedback(false), 2000);
    }
  };

  return (
    <div
      id="gold-clean-app"
      dir="rtl"
      className="min-h-screen bg-[#0f1015] text-[#f4f4f6] flex flex-col items-center justify-between px-4 py-8 sm:py-12 selection:bg-amber-400/30 selection:text-amber-200"
    >
      {/* Top Share Action */}
      <header className="w-full max-w-md flex justify-end mb-4">
        <button
          id="share-page-btn"
          onClick={handleSharePage}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-all cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5 text-amber-400" />
          <span>{shareFeedback ? 'تم نسخ رابط الصفحة!' : 'مشاركة'}</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-md flex flex-col items-center text-center">
        {/* Simple & Clean Brand Avatar */}
        <div
          id="brand-avatar"
          className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 p-0.5 shadow-xl shadow-amber-500/10 mb-4"
        >
          <div className="w-full h-full rounded-[14px] bg-[#14151b] flex flex-col items-center justify-center">
            <span className="text-2xl font-black tracking-wider text-amber-400 font-mono">
              GC
            </span>
            <span className="text-[10px] font-bold tracking-widest text-amber-200/80 -mt-1 uppercase">
              GOLD
            </span>
          </div>
        </div>

        {/* Brand Title */}
        <h1
          id="brand-title"
          className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1"
        >
          Gold Clean | جولد كلين
        </h1>

        {/* Tagline */}
        <p
          id="brand-tagline"
          className="text-sm text-neutral-400 font-medium mb-7 max-w-xs"
        >
          روابط الوصول السريع والمباشر لحساباتنا ومتجرنا الرسمي
        </p>

        {/* Links List */}
        <div id="links-container" className="w-full space-y-3.5">
          {links.map((link) => {
            const Icon = link.icon;
            const isCopied = copiedId === link.id;

            return (
              <a
                key={link.id}
                id={`link-item-${link.id}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  link.highlight
                    ? 'bg-gradient-to-r from-amber-500/15 via-[#1a1c24] to-[#14151c] border-amber-500/40 hover:border-amber-400 hover:scale-[1.02] shadow-lg shadow-amber-500/5'
                    : 'bg-[#16171f] hover:bg-[#1c1e28] border-white/10 hover:border-amber-400/40 hover:scale-[1.01]'
                }`}
              >
                {/* Left Side: Icon + Text */}
                <div className="flex items-center gap-3.5 text-right min-w-0 flex-1">
                  <div
                    className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors truncate">
                        {link.title}
                      </span>
                      {link.highlight && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                          الرسمي
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-400 truncate mt-0.5">
                      {link.subtitle}
                    </p>
                    <p className="text-[11px] font-mono text-amber-400/70 mt-0.5 truncate dir-ltr text-right">
                      {link.displayUrl}
                    </p>
                  </div>
                </div>

                {/* Right Side: Copy Button + Arrow */}
                <div className="flex items-center gap-1.5 shrink-0 pr-2">
                  <button
                    id={`copy-btn-${link.id}`}
                    onClick={(e) => handleCopy(e, link.url, link.id)}
                    title="نسخ الرابط"
                    className={`p-2 rounded-lg border transition-all ${
                      isCopied
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white border-white/5'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  <div className="p-2 rounded-lg text-neutral-400 group-hover:text-amber-400 transition-colors">
                    <ArrowUpLeft className="w-4 h-4 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </main>

      {/* Clean Footer */}
      <footer id="page-footer" className="mt-8 text-center text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} Gold Clean. جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}
