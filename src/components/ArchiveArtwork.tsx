import React, { useState } from 'react';
import { INSTITUTION_LOGOS } from '../data/archiveContent';

interface ArchiveLogoMarkProps {
  className?: string;
  highlightedPart?: 'A' | 'V' | null;
  variant?: 'framed' | 'bare-ivory' | 'bare-navy';
}

/**
 * Logo resmi ARCHIVE berdasarkan panduan halaman 4 PDF:
 * - Huruf A (kiri): alur terbuka yang menggambarkan kebebasan sirkulasi & berpikir.
 * - Huruf V (kanan): perjalanan berkelanjutan yang terus mencari arah.
 */
export const ArchiveLogoMark: React.FC<ArchiveLogoMarkProps> = ({
  className = 'w-10 h-10',
  highlightedPart = null,
  variant = 'framed',
}) => {
  const isBareIvory = variant === 'bare-ivory';
  const isBareNavy = variant === 'bare-navy';

  const strokeFill = isBareNavy ? '#082052' : '#F8F0E5';

  const opacityA = highlightedPart === 'V' ? 0.28 : 1;
  const opacityV = highlightedPart === 'A' ? 0.28 : 1;

  if (isBareIvory || isBareNavy) {
    return (
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Logo ARCHIVE"
      >
        <g style={{ opacity: opacityA, transition: 'opacity 180ms ease' }}>
          <polygon points="44,190 70,190 88,108 62,122" fill={strokeFill} />
        </g>
        <g style={{ opacity: opacityV, transition: 'opacity 180ms ease' }}>
          <polygon
            points="106,52 84,84 136,190 162,190 220,130 220,94 150,164"
            fill={strokeFill}
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Resmi ARCHIVE"
    >
      {/* Bingkai luar Warm Ivory */}
      <rect width="240" height="240" rx="22" fill="#F8F0E5" />
      {/* Bidang utama Deep Navy */}
      <clipPath id="archiveInnerClip">
        <rect x="24" y="24" width="192" height="192" rx="26" />
      </clipPath>
      <rect x="24" y="24" width="192" height="192" rx="26" fill="#082052" />
      <g clipPath="url(#archiveInnerClip)">
        {/* Huruf A (bagian kiri) — sirkulasi bebas dengan alur terbuka */}
        <g style={{ opacity: opacityA, transition: 'opacity 180ms ease' }}>
          <polygon points="46,188 72,188 89,110 64,123" fill="#F8F0E5" />
          <polygon points="107,54 84,88 102,122 121,88" fill="#F8F0E5" />
        </g>
        {/* Huruf V (bagian kanan) — perjalanan yang terus berlanjut */}
        <g style={{ opacity: opacityV, transition: 'opacity 180ms ease' }}>
          <polygon
            points="107,54 84,88 134,188 160,188 220,127 220,92 149,163"
            fill="#F8F0E5"
          />
        </g>
      </g>
    </svg>
  );
};

/**
 * Ilustrasi kotak arsip tembus pandang yang diadaptasi dari halaman 2 PDF TEMA ARCHIVE.
 */
export const ArchivalFolderBox: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 380 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi kotak arsip gagasan arsitektur ARCHIVE"
    >
      <defs>
        <linearGradient id="boxBackdrop" x1="0" y1="0" x2="380" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8AA8CC" />
          <stop offset="100%" stopColor="#B8CEE6" />
        </linearGradient>
        <linearGradient id="folderSheet" x1="120" y1="60" x2="290" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#082052" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#082052" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <rect width="380" height="420" rx="24" fill="url(#boxBackdrop)" />

      {/* Lembar arsip belakang dengan tab */}
      <path
        d="M126 84 C126 74 134 66 144 66 L204 66 C212 66 218 70 223 77 L232 90 L318 140 C326 145 330 153 330 162 L330 282 L126 164 Z"
        fill="url(#folderSheet)"
        stroke="#082052"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />

      {/* Lembar arsip tengah */}
      <path
        d="M104 118 C104 108 112 100 122 100 L168 100 C175 100 181 104 185 110 L193 122 L296 182 C304 186 308 194 308 203 L308 310 L104 192 Z"
        fill="#082052"
        fillOpacity="0.12"
        stroke="#082052"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />

      <path
        d="M84 146 C84 136 92 128 102 128 L148 128 C155 128 161 132 165 138 L173 150 L274 208 C282 213 286 221 286 230 L286 330 L84 212 Z"
        fill="#082052"
        fillOpacity="0.16"
        stroke="#F8F0E5"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Kotak wadah transparan depan */}
      <polygon
        points="54,230 154,174 328,274 228,332"
        fill="#F8F0E5"
        fillOpacity="0.16"
        stroke="#F8F0E5"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <polygon
        points="54,230 228,332 228,396 54,294"
        fill="#082052"
        fillOpacity="0.26"
        stroke="#F8F0E5"
        strokeOpacity="0.32"
        strokeWidth="1.5"
      />
      <polygon
        points="228,332 328,274 328,338 228,396"
        fill="#082052"
        fillOpacity="0.38"
        stroke="#F8F0E5"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />

      {/* Pegangan kotak arsip */}
      <rect
        x="110"
        y="296"
        width="48"
        height="14"
        rx="7"
        transform="rotate(30 110 296)"
        fill="#082052"
        fillOpacity="0.45"
      />
    </svg>
  );
};

interface InstitutionalLogosProps {
  compact?: boolean;
}

/**
 * Menampilkan logo resmi Fakultas Teknik UNSOED dan Arsitektur UNSOED
 * di atas bidang Warm Ivory agar logo bertinta gelap tetap terbaca jelas.
 */
export const InstitutionalLogos: React.FC<InstitutionalLogosProps> = ({ compact = false }) => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-5 bg-[#F8F0E5] text-[#082052] rounded-xl border border-[#082052]/10 ${
        compact ? 'px-4 py-2.5' : 'px-5 py-3.5'
      }`}
    >
      {INSTITUTION_LOGOS.map((logo, idx) => (
        <React.Fragment key={logo.id}>
          {idx > 0 && <span className="h-8 w-px bg-[#082052]/15 hidden sm:block" aria-hidden="true" />}
          <div className="flex items-center gap-3">
            {!failed[logo.id] ? (
              <img
                src={logo.src}
                alt={logo.alt}
                referrerPolicy="no-referrer"
                onError={() => setFailed((prev) => ({ ...prev, [logo.id]: true }))}
                className={`${compact ? 'h-9' : 'h-11'} w-auto object-contain`}
              />
            ) : (
              <div className="h-10 px-3 flex items-center justify-center rounded border border-[#082052]/20 text-xs font-semibold">
                {logo.shortName}
              </div>
            )}
            {logo.id === 'ft-unsoed' && (
              <div className="text-left leading-tight">
                <p className="text-[11px] font-semibold tracking-wide text-[#082052]/70">Fakultas Teknik</p>
                <p className="text-xs font-bold text-[#082052]">Universitas Jenderal Soedirman</p>
              </div>
            )}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};
