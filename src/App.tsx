import React, { useState } from 'react';
import { ArrowDown, Check, Copy, Menu, X } from 'lucide-react';
import {
  ARCHIVE_INTRO,
  CONTACT_INFO,
  OFFICIAL_UNSOED,
  ORIGIN_THEME,
  SITE_META,
  SPONSOR_SHOWCASE,
} from './data/archiveContent';
import { ArchivalFolderBox, ArchiveLogoMark, InstitutionalLogos } from './components/ArchiveArtwork';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [highlightedLogoPart, setHighlightedLogoPart] = useState<'A' | 'V' | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleCopy = (value: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedText(value);
    window.setTimeout(() => setCopiedText(null), 2000);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#082052] text-[#F8F0E5]">
      {/* TOP BAR: 3 zona (Brand, 4 tautan navigasi, 1 aksi utama) */}
      <header className="sticky top-0 z-40 h-16 bg-[#082052]/95 backdrop-blur-sm border-b border-[#F8F0E5]/15">
        <div className="max-w-6xl mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark satu baris */}
          <a
            href="#beranda"
            className="inline-flex items-center gap-3 text-lg font-bold tracking-tight text-[#F8F0E5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F8F0E5]"
          >
            <ArchiveLogoMark variant="bare-ivory" className="w-6 h-6 shrink-0" />
            <span className="font-display">{SITE_META.brand}</span>
          </a>

          {/* Zona 2: 4 tautan navigasi satu baris */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F8F0E5]/80"
          >
            <a
              href="#tentang"
              className="hover:text-[#F8F0E5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
            <a
              href="#official"
              className="hover:text-[#F8F0E5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Arsi UNSOED
            </a>
            <a
              href="#origin"
              className="hover:text-[#F8F0E5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Tema Origin
            </a>
            <a
              href="#sponsor"
              className="hover:text-[#F8F0E5] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Sponsor
            </a>
          </nav>

          {/* Zona 3: 1 aksi utama */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#kontak"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#F8F0E5] text-[#082052] hover:bg-[#EFE5D6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F0E5]"
            >
              Contact Person
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Buka menu navigasi"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#F8F0E5]/20 text-[#F8F0E5] hover:bg-[#F8F0E5]/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#082052] border-b border-[#F8F0E5]/15 px-6 py-4 space-y-2">
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#F8F0E5]/90"
            >
              Tentang ARCHIVE &amp; Logo
            </a>
            <a
              href="#official"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#F8F0E5]/90"
            >
              Wadah Resmi Arsitektur UNSOED
            </a>
            <a
              href="#origin"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#F8F0E5]/90"
            >
              Tema Tahunan: ORIGIN
            </a>
            <a
              href="#sponsor"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#F8F0E5]/90"
            >
              Iklan &amp; Logo Sponsor
            </a>
            <div className="pt-2 border-t border-[#F8F0E5]/15">
              <a
                href="#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-2.5 px-4 rounded-lg bg-[#F8F0E5] text-[#082052] text-sm font-semibold text-center"
              >
                Contact Person
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* ====================================================================
            URUTAN 1A: PENGENALAN ARCHIVE (HERO) — DEEP NAVY (#082052)
            ==================================================================== */}
        <section
          id="beranda"
          className="bg-[#082052] text-[#F8F0E5] arch-grid-navy border-b border-[#F8F0E5]/15"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-[#F8F0E5]/75">
                    {ARCHIVE_INTRO.kicker}
                  </p>

                  <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F8F0E5] leading-[1.02]">
                    {ARCHIVE_INTRO.title}
                  </h1>

                  <p className="mt-6 text-base md:text-lg text-[#F8F0E5]/85 leading-relaxed max-w-xl">
                    {ARCHIVE_INTRO.lead}
                  </p>

                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#F8F0E5]/15 max-w-xl">
                    {ARCHIVE_INTRO.etymology.map((item) => (
                      <div key={item.word}>
                        <h2 className="text-lg font-bold text-[#F8F0E5]">{item.word}</h2>
                        <p className="mt-1.5 text-sm text-[#F8F0E5]/75 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#tentang"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F8F0E5] text-[#082052] text-sm font-semibold hover:bg-[#EFE5D6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F0E5]"
                  >
                    <span>Kenali Logo &amp; Filosofi</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <span className="text-xs font-mono text-[#F8F0E5]/65 tabular-nums">
                    {SITE_META.dateLabel} · KODE TEMA: {SITE_META.themeCode}
                  </span>
                </div>
              </div>

              {/* Emblem resmi ARCHIVE */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#F8F0E5]/20 bg-[#0D2B68]/60 p-8 md:p-10">
                <div className="flex items-center justify-between text-xs font-mono text-[#F8F0E5]/65 tabular-nums">
                  <span>IDENTITAS EVENT</span>
                  <span>ARSITEKTUR UNSOED</span>
                </div>

                <div className="my-10 flex items-center justify-center">
                  <ArchiveLogoMark className="w-52 h-52 sm:w-60 sm:h-60 shadow-2xl" />
                </div>

                <div className="pt-5 border-t border-[#F8F0E5]/15 flex items-center justify-between text-xs text-[#F8F0E5]/75">
                  <span>Architecture + Eventory</span>
                  <span className="font-mono">7–9 DESEMBER</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            URUTAN 1B: FILOSOFI LOGO & IDENTITAS WARNA — WARM IVORY (#F8F0E5)
            ==================================================================== */}
        <section
          id="tentang"
          className="bg-[#F8F0E5] text-[#082052] arch-grid-ivory border-b border-[#082052]/15"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 space-y-20">
            {/* Makna Event & Kotak Arsip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="max-w-sm mx-auto lg:mx-0">
                  <ArchivalFolderBox className="w-full h-auto shadow-sm rounded-3xl" />
                  <p className="mt-3 text-xs text-[#082052]/65 italic">
                    Gbr. 01 — Ilustrasi arsip kolektif gagasan dan proses perancangan arsitektur.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <p className="text-xs font-medium tracking-widest uppercase text-[#082052]/65 mb-3">
                  01. Tentang ARCHIVE
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#082052]">
                  Rekam Perjalanan Gagasan Arsitektur
                </h2>

                <div className="mt-6 space-y-4 text-base md:text-lg text-[#082052]/85 leading-relaxed max-w-prose">
                  {ARCHIVE_INTRO.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-[#082052]/15">
                  <h3 className="text-xl font-bold text-[#082052]">{ARCHIVE_INTRO.colorsTitle}</h3>
                  <p className="mt-2 text-sm md:text-base text-[#082052]/80 leading-relaxed max-w-prose">
                    {ARCHIVE_INTRO.colorsDescription}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ARCHIVE_INTRO.colors.map((swatch) => (
                      <div
                        key={swatch.hex}
                        className="flex items-start justify-between gap-3 p-4 rounded-xl border border-[#082052]/15 bg-[#EFE5D6]/55"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className="w-9 h-9 rounded-lg border border-[#082052]/20 shrink-0 mt-0.5"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-bold text-[#082052]">{swatch.name}</p>
                            <p className="font-mono text-xs text-[#082052]/70">{swatch.hex}</p>
                            <p className="mt-1.5 text-xs text-[#082052]/75 leading-relaxed">
                              {swatch.meaning}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(swatch.hex)}
                          aria-label={`Salin kode warna ${swatch.hex}`}
                          className="p-1.5 rounded border border-[#082052]/20 text-[#082052] hover:bg-[#082052] hover:text-[#F8F0E5] transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedText === swatch.hex ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-[#082052]/15" />

            {/* Filosofi Logo Huruf A & Huruf V */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
                <div className="p-6 rounded-2xl border border-[#082052]/15 bg-[#EFE5D6]/60">
                  <ArchiveLogoMark
                    className="w-52 h-52 sm:w-60 sm:h-60"
                    highlightedPart={highlightedLogoPart}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHighlightedLogoPart((prev) => (prev === 'A' ? null : 'A'))
                    }
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      highlightedLogoPart === 'A'
                        ? 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                        : 'border-[#082052]/25 text-[#082052] hover:bg-[#082052]/10'
                    }`}
                  >
                    Sorot Huruf A
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setHighlightedLogoPart((prev) => (prev === 'V' ? null : 'V'))
                    }
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      highlightedLogoPart === 'V'
                        ? 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                        : 'border-[#082052]/25 text-[#082052] hover:bg-[#082052]/10'
                    }`}
                  >
                    Sorot Huruf V
                  </button>
                  {highlightedLogoPart && (
                    <button
                      type="button"
                      onClick={() => setHighlightedLogoPart(null)}
                      className="px-2.5 py-1.5 text-xs text-[#082052]/70 hover:text-[#082052] cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#082052]">
                  {ARCHIVE_INTRO.logoTitle}
                </h2>
                <p className="mt-3 text-base text-[#082052]/80 leading-relaxed max-w-prose">
                  {ARCHIVE_INTRO.logoIntro}
                </p>

                <div className="mt-8 space-y-5">
                  {ARCHIVE_INTRO.logoParts.map((part) => {
                    const active = highlightedLogoPart === part.id;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() =>
                          setHighlightedLogoPart((prev) => (prev === part.id ? null : part.id))
                        }
                        className={`w-full text-left p-6 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#082052] text-[#F8F0E5] border-[#082052]'
                            : 'bg-[#EFE5D6]/45 text-[#082052] border-[#082052]/15 hover:border-[#082052]/40'
                        }`}
                      >
                        <p
                          className={`text-xs font-mono uppercase tracking-wider ${
                            active ? 'text-[#F8F0E5]/70' : 'text-[#082052]/65'
                          }`}
                        >
                          {part.label}
                        </p>
                        <h3 className="mt-1.5 text-xl font-bold">{part.title}</h3>
                        <p
                          className={`mt-2 text-sm md:text-base leading-relaxed ${
                            active ? 'text-[#F8F0E5]/85' : 'text-[#082052]/80'
                          }`}
                        >
                          {part.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            URUTAN 2: OFFICIAL WADAH PAMERAN ARSITEKTUR UNSOED — DEEP NAVY (#082052)
            ==================================================================== */}
        <section
          id="official"
          className="bg-[#082052] text-[#F8F0E5] border-b border-[#F8F0E5]/15"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-widest uppercase text-[#F8F0E5]/70 mb-3">
                  {OFFICIAL_UNSOED.index}
                </p>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F8F0E5]">
                  {OFFICIAL_UNSOED.heading}
                </h2>
                <p className="mt-5 text-base md:text-lg text-[#F8F0E5]/85 leading-relaxed max-w-prose">
                  {OFFICIAL_UNSOED.description}
                </p>

                <dl className="mt-8 divide-y divide-[#F8F0E5]/15 border-y border-[#F8F0E5]/15 max-w-xl">
                  {OFFICIAL_UNSOED.details.map((item) => (
                    <div
                      key={item.label}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <dt className="text-xs uppercase tracking-wider text-[#F8F0E5]/65">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#F8F0E5] tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#F8F0E5]/20 bg-[#0D2B68]/60 p-8 flex flex-col gap-6">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#F8F0E5]/65">
                      Identitas Institusi
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#F8F0E5]">
                      Arsitektur Fakultas Teknik UNSOED
                    </h3>
                  </div>

                  <InstitutionalLogos />

                  <p className="text-xs text-[#F8F0E5]/70 leading-relaxed">
                    Diselenggarakan oleh Program Studi Arsitektur sebagai ruang dokumentasi dan
                    apresiasi karya mahasiswa Fakultas Teknik Universitas Jenderal Soedirman.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            URUTAN 3: TEMA TAHUNAN (KODE TEMA: ORIGIN) — WARM IVORY (#F8F0E5)
            ==================================================================== */}
        <section
          id="origin"
          className="bg-[#F8F0E5] text-[#082052] arch-grid-ivory border-b border-[#082052]/15"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-widest uppercase text-[#082052]/65 mb-3">
                  {ORIGIN_THEME.index}
                </p>
                <div className="font-mono text-sm font-semibold tracking-widest text-[#082052]/70 mb-1">
                  KODE: {ORIGIN_THEME.code}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#082052]">
                  {ORIGIN_THEME.heading}
                </h2>
              </div>

              <div className="lg:col-span-7">
                <p className="text-base md:text-xl text-[#082052]/90 leading-relaxed max-w-prose">
                  {ORIGIN_THEME.statement}
                </p>
              </div>
            </div>

            <div className="mt-14 pt-10 border-t border-[#082052]/15 grid grid-cols-1 md:grid-cols-3 gap-8">
              {ORIGIN_THEME.pillars.map((pillar) => (
                <div key={pillar.code} className="space-y-3">
                  <p className="font-mono text-xs text-[#082052]/60 tabular-nums">
                    {pillar.code} / {ORIGIN_THEME.code}
                  </p>
                  <h3 className="text-xl font-bold text-[#082052]">{pillar.title}</h3>
                  <p className="text-sm text-[#082052]/80 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            URUTAN 4: PANEL GAMBAR IKLAN & LOGO SPONSOR (.WEBP) — DEEP NAVY (#082052)
            ==================================================================== */}
        <section
          id="sponsor"
          className="bg-[#082052] text-[#F8F0E5] border-b border-[#F8F0E5]/15"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 space-y-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-[#F8F0E5]/70 mb-3">
                {SPONSOR_SHOWCASE.index}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#F8F0E5]">
                {SPONSOR_SHOWCASE.heading}
              </h2>
              <p className="mt-4 text-base text-[#F8F0E5]/80 leading-relaxed">
                {SPONSOR_SHOWCASE.description}
              </p>
            </div>

            {/* Bagian A: Panel Gambar Iklan Sponsor (.webp) */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#F8F0E5]/65 mb-5">
                {SPONSOR_SHOWCASE.adsHeading}
              </h3>

              <div className="sponsor-ad-grid">
                {SPONSOR_SHOWCASE.ads.map((ad) => (
                  <figure key={ad.id} className="space-y-2.5">
                    <div className="sponsor-ad-panel">
                      {!failedImages[ad.id] ? (
                        <img
                          src={ad.src}
                          alt={ad.alt}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(ad.id)}
                          className="sponsor-ad-img"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                          <p className="text-base font-semibold text-[#F8F0E5]">{ad.title}</p>
                          <p className="mt-1.5 font-mono text-xs text-[#F8F0E5]/65">
                            {ad.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  </figure>
                ))}
              </div>
            </div>

            {/* Bagian B: Panel Logo Sponsor (.webp) */}
            <div className="pt-10 border-t border-[#F8F0E5]/15">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#F8F0E5]/65 mb-5">
                {SPONSOR_SHOWCASE.logosHeading}
              </h3>

              <div className="sponsor-logo-grid">
                {SPONSOR_SHOWCASE.logos.map((logo) => (
                  <div key={logo.id} className="sponsor-logo-tile">
                    {!failedImages[logo.id] ? (
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(logo.id)}
                        className="sponsor-logo-img"
                      />
                    ) : (
                      <div className="text-center">
                        <p className="text-sm font-bold text-[#082052]">{logo.name}</p>
                        <p className="mt-1 font-mono text-[11px] text-[#082052]/60">
                          {logo.src}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            URUTAN 5: CONTACT PERSON (INQUIRY) — WARM IVORY (#F8F0E5)
            ==================================================================== */}
        <section id="kontak" className="bg-[#F8F0E5] text-[#082052]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-widest uppercase text-[#082052]/65 mb-3">
                  {CONTACT_INFO.index}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#082052]">
                  {CONTACT_INFO.heading}
                </h2>
                <p className="mt-4 text-base text-[#082052]/80 leading-relaxed max-w-prose">
                  {CONTACT_INFO.description}
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#082052]/15 border-y border-[#082052]/15">
                {CONTACT_INFO.contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#082052]/65">
                        {contact.role} · {contact.note}
                      </p>
                      <p className="mt-1 text-base font-bold text-[#082052]">{contact.name}</p>
                      <p className="mt-0.5 font-mono text-sm text-[#082052]/85 tabular-nums">
                        {contact.detail}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(contact.detail)}
                      className="inline-flex items-center gap-1.5 self-start sm:self-center px-3.5 py-2 rounded-lg border border-[#082052]/20 text-xs font-semibold text-[#082052] hover:bg-[#082052] hover:text-[#F8F0E5] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      {copiedText === contact.detail ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salin Kontak</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#082052] text-[#F8F0E5] border-t border-[#F8F0E5]/15">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <ArchiveLogoMark variant="bare-ivory" className="w-5 h-5 shrink-0" />
            <div className="text-sm">
              <span className="font-semibold text-[#F8F0E5]">
                ARCHIVE · {SITE_META.themeCode} ({SITE_META.themeFull})
              </span>
              <span className="mx-2 text-[#F8F0E5]/40" aria-hidden="true">
                ·
              </span>
              <span className="text-[#F8F0E5]/70">{SITE_META.institution}</span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#F8F0E5]/75">
            <a href="#beranda" className="hover:text-[#F8F0E5] transition-colors">
              Atas
            </a>
            <a href="#sponsor" className="hover:text-[#F8F0E5] transition-colors">
              Sponsor
            </a>
            <a href="#kontak" className="hover:text-[#F8F0E5] transition-colors">
              Contact Person
            </a>
            <span className="tabular-nums text-[#F8F0E5]/55">{SITE_META.dateLabel}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
