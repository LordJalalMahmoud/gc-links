import React, { useEffect, useState } from 'react';
import {
  ShoppingBag,
  Briefcase,
  Landmark,
  PackageCheck,
  Facebook,
  Instagram,
  ArrowUpLeft,
  Copy,
  Check,
  Share2,
  QrCode,
  X,
  Globe,
  Sparkles,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  displayUrl: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBoxClass: string;
  badge?: string;
  badgeClass?: string;
  highlight?: boolean;
}

interface LinkSection {
  id: string;
  label: string;
  items: LinkItem[];
  compactGrid?: boolean;
}

const PAGE_URL = 'https://links.g-c.store';

export default function App() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);
  const [qrOpen, setQrOpen] = useState(false);

  const sections: LinkSection[] = [
    {
      id: 'official',
      label: 'المتجر والمنصات الرسمية',
      items: [
        {
          id: 'store',
          title: 'المتجر الإلكتروني الرسمي',
          subtitle: 'تصفح واطلب جميع منتجات جولد كلين الأصلية',
          url: 'https://g-c.store',
          displayUrl: 'g-c.store',
          icon: ShoppingBag,
          iconBoxClass:
            'bg-gradient-to-br from-[#f8de7f] via-[#d4af37] to-[#9f7717] text-[#11100b] shadow-lg shadow-amber-500/25',
          badge: 'الرسمي',
          badgeClass:
            'bg-amber-400/15 text-amber-200 border-amber-400/35',
          highlight: true,
        },
        {
          id: 'portfolio',
          title: 'معرض وسابقة الأعمال',
          subtitle: 'استعرض مشاريعنا وسابقة أعمالنا ونتائج خدماتنا',
          url: 'https://portfolio.g-c.store/',
          displayUrl: 'portfolio.g-c.store',
          icon: Briefcase,
          iconBoxClass:
            'bg-amber-500/10 text-amber-300 border border-amber-400/25',
        },
      ],
    },
    {
      id: 'systems',
      label: 'أنظمة الإدارة والعمل',
      items: [
        {
          id: 'fawatery',
          title: 'النظام المالي',
          subtitle: 'إدارة الفواتير والمبيعات والحسابات والمصروفات',
          url: 'https://fawatery.g-c.store',
          displayUrl: 'fawatery.g-c.store',
          icon: Landmark,
          iconBoxClass:
            'bg-emerald-500/10 text-emerald-300 border border-emerald-400/25',
          badge: 'داخلي',
          badgeClass:
            'bg-emerald-400/10 text-emerald-300 border-emerald-400/25',
        },
        {
          id: 'orders',
          title: 'نظام إدارة الطلبات',
          subtitle: 'متابعة الطلبات وتنظيم التشغيل وعمليات التوصيل',
          url: 'https://server.g-c.store',
          displayUrl: 'server.g-c.store',
          icon: PackageCheck,
          iconBoxClass:
            'bg-sky-500/10 text-sky-300 border border-sky-400/25',
          badge: 'داخلي',
          badgeClass:
            'bg-sky-400/10 text-sky-300 border-sky-400/25',
        },
      ],
    },
    {
      id: 'social',
      label: 'تابعنا على منصات التواصل',
      compactGrid: true,
      items: [
        {
          id: 'facebook',
          title: 'فيسبوك',
          subtitle: 'الصفحة الرسمية',
          url: 'https://facebook.com/tooplady',
          displayUrl: 'facebook.com/tooplady',
          icon: Facebook,
          iconBoxClass:
            'bg-blue-500/12 text-blue-300 border border-blue-400/25',
        },
        {
          id: 'instagram',
          title: 'انستغرام',
          subtitle: 'الريلز والنتائج',
          url: 'https://instagram.com/gold.clean.eg',
          displayUrl: '@gold.clean.eg',
          icon: Instagram,
          iconBoxClass:
            'bg-gradient-to-br from-pink-500/20 via-rose-500/15 to-amber-400/15 text-pink-300 border border-pink-400/25',
        },
      ],
    },
  ];

  useEffect(() => {
    if (!qrOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrOpen]);

  const showToast = (message: string) => {
    setToastText(message);
    window.setTimeout(() => {
      setToastText((current) => (current === message ? null : current));
    }, 2200);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopy = async (
    e: React.MouseEvent,
    url: string,
    id: string,
    label: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    await copyToClipboard(url);
    setCopiedId(id);
    showToast(`تم نسخ رابط ${label}`);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2000);
  };

  const handleSharePage = async () => {
    const shareUrl =
      window.location.hostname === 'localhost' ? PAGE_URL : window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Gold Clean | روابط جولد كلين',
          text: 'جميع المواقع والأنظمة والروابط الرسمية لشركة جولد كلين',
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy only on non-abort? Keep quiet on cancel.
        return;
      }
    }
    await copyToClipboard(shareUrl);
    showToast('تم نسخ رابط الصفحة بنجاح');
  };

  const shareUrl =
    typeof window !== 'undefined' && window.location.hostname !== 'localhost'
      ? window.location.href
      : PAGE_URL;

  return (
    <div
      id="gold-clean-app"
      dir="rtl"
      className="relative min-h-screen bg-[#090a0e] text-[#f5f3ee] flex flex-col items-center justify-between px-4 sm:px-6 py-7 sm:py-10 overflow-hidden"
    >
      {/* Ambient Luxury Lighting & Architectural Grid */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-luxury-grid absolute inset-0" />
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-amber-400/12 blur-[120px]" />
        <div className="absolute top-[42%] -right-32 w-[300px] h-[300px] rounded-full bg-amber-500/6 blur-[110px]" />
        <div className="absolute bottom-0 -left-24 w-[320px] h-[260px] rounded-full bg-emerald-500/5 blur-[110px]" />
      </div>

      {/* Top Action Bar */}
      <header
        className="relative z-10 w-full max-w-[460px] flex items-center justify-between gap-2 mb-6 animate-fade-up"
        style={{ animationDelay: '0ms' }}
      >
        <div
          dir="ltr"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-latin font-medium text-neutral-300"
        >
          <Globe className="w-3.5 h-3.5 text-amber-400" />
          <span>links.g-c.store</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="qr-modal-btn"
            type="button"
            onClick={() => setQrOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/[0.05] hover:bg-amber-400/15 text-neutral-200 hover:text-amber-200 border border-white/10 hover:border-amber-400/35 backdrop-blur-md transition-all cursor-pointer"
            aria-label="عرض رمز QR"
          >
            <QrCode className="w-3.5 h-3.5 text-amber-400" />
            <span>QR</span>
          </button>

          <button
            id="share-page-btn"
            type="button"
            onClick={handleSharePage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/[0.05] hover:bg-amber-400/15 text-neutral-200 hover:text-amber-200 border border-white/10 hover:border-amber-400/35 backdrop-blur-md transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-amber-400" />
            <span>مشاركة</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[460px] flex flex-col items-center">
        {/* Brand Emblem & Heading */}
        <section
          className="flex flex-col items-center text-center mb-8 animate-fade-up"
          style={{ animationDelay: '70ms' }}
        >
          <div className="relative mb-5">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[30px] bg-gradient-to-br from-amber-300/25 via-amber-500/10 to-transparent blur-xl"
            />
            <div
              id="brand-avatar"
              className="relative w-24 h-24 rounded-[26px] bg-gradient-to-br from-[#f8e18d] via-[#d4af37] to-[#8c6614] p-[1.5px] shadow-2xl shadow-amber-500/20"
            >
              <div className="w-full h-full rounded-[24.5px] bg-[#0f1117] flex flex-col items-center justify-center relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-amber-300/12 to-transparent"
                />
                <Sparkles className="w-3.5 h-3.5 text-amber-300/90 absolute top-2.5 right-2.5" />
                <span className="font-display text-[28px] font-bold tracking-[0.08em] bg-gradient-to-b from-[#fff1b8] via-[#e4be51] to-[#b58720] bg-clip-text text-transparent leading-none">
                  GC
                </span>
                <span className="font-latin text-[9px] font-semibold tracking-[0.26em] text-amber-200/75 mt-1 uppercase">
                  GOLD CLEAN
                </span>
              </div>
            </div>
          </div>

          <p className="font-display text-xs sm:text-[13px] tracking-[0.28em] text-amber-300/90 uppercase mb-1">
            Gold Clean
          </p>
          <h1
            id="brand-title"
            className="text-3xl sm:text-[34px] font-extrabold text-white tracking-tight leading-tight mb-2"
          >
            جولد كلين
          </h1>
          <p
            id="brand-tagline"
            className="text-sm text-neutral-400 font-normal leading-relaxed max-w-xs"
          >
            دليلك السريع لجميع مواقع وأنظمة وصفحات جولد كلين الرسمية في مكان واحد
          </p>
        </section>

        {/* Categorized Links */}
        <div id="links-container" className="w-full space-y-6">
          {sections.map((section, sectionIdx) => (
            <section
              key={section.id}
              id={`section-${section.id}`}
              className="animate-fade-up"
              style={{ animationDelay: `${130 + sectionIdx * 90}ms` }}
            >
              {/* Section Divider Header */}
              <div className="flex items-center gap-3 mb-3 px-1">
                <span className="text-[11px] font-bold tracking-wide text-amber-300/85 whitespace-nowrap">
                  {section.label}
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-amber-400/25 via-white/10 to-transparent" />
              </div>

              {section.compactGrid ? (
                <div className="grid grid-cols-2 gap-3">
                  {section.items.map((link) => {
                    const Icon = link.icon;
                    const isCopied = copiedId === link.id;
                    return (
                      <a
                        key={link.id}
                        id={`link-item-${link.id}`}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex flex-col justify-between p-4 rounded-2xl bg-white/[0.035] hover:bg-white/[0.07] border border-white/10 hover:border-amber-400/40 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${link.iconBoxClass}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              id={`copy-btn-${link.id}`}
                              type="button"
                              onClick={(e) => handleCopy(e, link.url, link.id, link.title)}
                              title={`نسخ رابط ${link.title}`}
                              aria-label={`نسخ رابط ${link.title}`}
                              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                isCopied
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                  : 'bg-white/[0.04] hover:bg-white/12 text-neutral-400 hover:text-white border-white/8'
                              }`}
                            >
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <span className="p-1 text-neutral-500 group-hover:text-amber-300 transition-colors">
                              <ArrowUpLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </span>
                          </div>
                        </div>

                        <div className="text-right min-w-0">
                          <div className="font-bold text-sm text-white group-hover:text-amber-200 transition-colors">
                            {link.title}
                          </div>
                          <div className="text-[11px] text-neutral-400 mt-0.5">
                            {link.subtitle}
                          </div>
                          <div
                            dir="ltr"
                            className="font-latin text-[11px] text-amber-300/70 truncate mt-1.5 text-right"
                          >
                            {link.displayUrl}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  {section.items.map((link) => {
                    const Icon = link.icon;
                    const isCopied = copiedId === link.id;
                    return (
                      <a
                        key={link.id}
                        id={`link-item-${link.id}`}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group relative overflow-hidden flex items-center justify-between gap-3 p-4 rounded-2xl border backdrop-blur-md transition-all duration-200 cursor-pointer ${
                          link.highlight
                            ? 'featured-sheen bg-gradient-to-l from-amber-400/[0.16] via-[#171820]/95 to-[#121319]/95 border-amber-400/45 hover:border-amber-300/80 shadow-xl shadow-amber-500/10 hover:-translate-y-0.5'
                            : 'bg-white/[0.035] hover:bg-white/[0.065] border-white/10 hover:border-amber-400/35 hover:-translate-y-0.5'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 text-right min-w-0 flex-1">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${link.iconBoxClass}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`font-bold text-[15px] transition-colors ${
                                  link.highlight
                                    ? 'text-white group-hover:text-amber-200'
                                    : 'text-white group-hover:text-amber-200'
                                }`}
                              >
                                {link.title}
                              </span>
                              {link.badge && (
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                    link.badgeClass ??
                                    'bg-amber-400/15 text-amber-200 border-amber-400/30'
                                  }`}
                                >
                                  {link.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-neutral-400 mt-0.5 leading-snug">
                              {link.subtitle}
                            </p>
                            <p
                              dir="ltr"
                              className="font-latin text-[11px] font-medium text-amber-300/80 mt-1 truncate text-right"
                            >
                              {link.displayUrl}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            id={`copy-btn-${link.id}`}
                            type="button"
                            onClick={(e) => handleCopy(e, link.url, link.id, link.title)}
                            title={`نسخ رابط ${link.title}`}
                            aria-label={`نسخ رابط ${link.title}`}
                            className={`p-2 rounded-xl border transition-all cursor-pointer ${
                              isCopied
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-white/[0.04] hover:bg-white/12 text-neutral-400 hover:text-white border-white/8'
                            }`}
                          >
                            {isCopied ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          <div
                            className={`p-2 rounded-xl transition-colors ${
                              link.highlight
                                ? 'text-amber-300 bg-amber-400/10 group-hover:bg-amber-400/20'
                                : 'text-neutral-400 group-hover:text-amber-300'
                            }`}
                          >
                            <ArrowUpLeft className="w-4 h-4 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        id="page-footer"
        className="relative z-10 w-full max-w-[460px] mt-10 pt-5 border-t border-white/8 text-center animate-fade-up"
        style={{ animationDelay: '420ms' }}
      >
        <div
          dir="ltr"
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-latin text-neutral-500 mb-2"
        >
          <a href="https://g-c.store" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
            g-c.store
          </a>
          <span className="text-amber-400/40">•</span>
          <a href="https://fawatery.g-c.store" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
            fawatery.g-c.store
          </a>
          <span className="text-amber-400/40">•</span>
          <a href="https://server.g-c.store" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">
            server.g-c.store
          </a>
        </div>
        <p className="text-xs text-neutral-500">
          © {new Date().getFullYear()} Gold Clean | جولد كلين — جميع الحقوق محفوظة
        </p>
      </footer>

      {/* Copy Toast */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#151821]/95 border border-amber-400/40 text-amber-100 text-xs font-semibold shadow-2xl shadow-black/60 backdrop-blur-md flex items-center gap-2 whitespace-nowrap animate-modal-in"
        >
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{toastText}</span>
        </div>
      )}

      {/* QR Code Modal */}
      {qrOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={() => setQrOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-3xl bg-[#12141c] border border-amber-400/30 p-6 text-center shadow-2xl shadow-black/70 animate-modal-in"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 id="qr-modal-title" className="text-sm font-bold text-white">
                رمز QR لصفحة الروابط
              </h2>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="إغلاق"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-white shadow-inner mb-4">
              <QRCodeSVG
                value={shareUrl}
                size={184}
                bgColor="#ffffff"
                fgColor="#0c0d12"
                level="M"
              />
            </div>

            <p dir="ltr" className="font-latin text-xs font-medium text-amber-300 mb-1">
              links.g-c.store
            </p>
            <p className="text-xs text-neutral-400 mb-4">
              امسح الرمز للوصول السريع لجميع روابط جولد كلين
            </p>

            <button
              type="button"
              onClick={async () => {
                await copyToClipboard(shareUrl);
                showToast('تم نسخ رابط الصفحة بنجاح');
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-l from-[#e9c657] to-[#c99b24] hover:from-[#f3d674] hover:to-[#d8a92c] text-[#11100b] text-xs font-bold transition-all cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>نسخ رابط الصفحة</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
