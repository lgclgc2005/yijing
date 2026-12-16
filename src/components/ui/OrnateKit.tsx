import React from 'react';
import { Eye } from 'lucide-react';

/**
 * OrnateFrame — Double-bordered fantasy filigree card with corner scrolls & golden top/bottom apexes
 * Matches Observation, Quiz, Profile, Friend PK, Check-in, Daily Task, and Share Poster frames.
 */
export const OrnateFrame: React.FC<{
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'purple';
  className?: string;
  innerClassName?: string;
  onClick?: () => void;
}> = ({ children, variant = 'default', className = '', innerClassName = '', onClick }) => {
  const borderTone =
    variant === 'gold'
      ? 'border-[#F2C66D]/60 shadow-[0_0_24px_rgba(242,198,109,0.16),0_12px_28px_rgba(6,7,18,0.52)]'
      : variant === 'purple'
      ? 'border-[#B69BFF]/50 shadow-[0_0_22px_rgba(155,123,255,0.22),0_12px_28px_rgba(6,7,18,0.52)]'
      : 'border-[#C5B2E8]/32 shadow-[0_12px_28px_rgba(6,7,18,0.48)]';

  const bgTone =
    variant === 'gold'
      ? 'bg-gradient-to-b from-[#3A314C]/82 via-[#24213B]/88 to-[#1A1A32]/92'
      : variant === 'purple'
      ? 'bg-gradient-to-b from-[#332A5C]/80 via-[#221F44]/88 to-[#191933]/92'
      : 'bg-gradient-to-b from-[#2A2B4C]/78 via-[#1E203C]/85 to-[#171830]/90';

  const accentStroke = variant === 'gold' ? '#F5CE78' : '#C9B4EE';

  return (
    <div
      onClick={onClick}
      className={`relative rounded-2xl border backdrop-blur-md ${borderTone} ${bgTone} ${
        onClick ? 'cursor-pointer active:scale-[0.985] transition-transform' : ''
      } ${className}`}
    >
      {/* Inner hairline filigree border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4px] rounded-[12px] border border-white/10"
      />
      {/* Top & bottom warm center glow lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#F5CE78]/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-[1.5px] bg-gradient-to-r from-transparent via-[#F5CE78]/60 to-transparent"
      />
      {/* Four delicate SVG corner flourishes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1 left-1 w-4 h-4 opacity-75"
      >
        <path d="M2 14 V5 Q2 2 5 2 H14" fill="none" stroke={accentStroke} strokeWidth="1.4" />
        <circle cx="5" cy="5" r="1.4" fill="#F5CE78" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1 right-1 w-4 h-4 opacity-75 -scale-x-100"
      >
        <path d="M2 14 V5 Q2 2 5 2 H14" fill="none" stroke={accentStroke} strokeWidth="1.4" />
        <circle cx="5" cy="5" r="1.4" fill="#F5CE78" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute bottom-1 left-1 w-4 h-4 opacity-75 -scale-y-100"
      >
        <path d="M2 14 V5 Q2 2 5 2 H14" fill="none" stroke={accentStroke} strokeWidth="1.4" />
        <circle cx="5" cy="5" r="1.4" fill="#F5CE78" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute bottom-1 right-1 w-4 h-4 opacity-75 -scale-x-100 -scale-y-100"
      >
        <path d="M2 14 V5 Q2 2 5 2 H14" fill="none" stroke={accentStroke} strokeWidth="1.4" />
        <circle cx="5" cy="5" r="1.4" fill="#F5CE78" />
      </svg>
      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </div>
  );
};

/**
 * WingedTitle — Luminous golden serif title flanked by translucent lavender-gold feathered wings & starburst crown
 * Matches Leaderboard, Achievements, Daily Tasks, Friend PK, Check-in, Rewarded Ad, Success, and Level Up mockups.
 */
export const WingedTitle: React.FC<{
  title: string;
  english?: string;
  subtitle?: string;
  size?: 'md' | 'lg';
  className?: string;
}> = ({ title, english, subtitle, size = 'lg', className = '' }) => (
  <div className={`relative flex flex-col items-center text-center select-none ${className}`}>
    {/* Top arcane starburst crest */}
    <svg viewBox="0 0 180 34" className="w-40 h-7 -mb-2 pointer-events-none opacity-90" aria-hidden="true">
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9B7BFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#F8D88A" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9B7BFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M40 30 A56 40 0 0 1 140 30" fill="none" stroke="url(#crestGold)" strokeWidth="1.4" />
      <path d="M56 32 A40 28 0 0 1 124 32" fill="none" stroke="rgba(180,154,255,0.45)" strokeWidth="1" />
      {/* Center 4-point star */}
      <path d="M90 3 L93 13 L103 16 L93 19 L90 29 L87 19 L77 16 L87 13 Z" fill="#FFF2C4" />
      <circle cx="62" cy="18" r="1.8" fill="#F2C66D" />
      <circle cx="118" cy="18" r="1.8" fill="#F2C66D" />
    </svg>

    {/* Title row with luminous feathered wings */}
    <div className="relative flex items-center justify-center gap-2">
      {/* Left wing */}
      <svg viewBox="0 0 64 40" className="w-11 h-7 shrink-0 pointer-events-none" aria-hidden="true">
        <defs>
          <linearGradient id="wingLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="52%" stopColor="#D6B5FF" />
            <stop offset="100%" stopColor="#7C56E8" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <path
          d="M60 32 C42 28, 22 20, 4 5 C14 19, 25 26, 44 30 C24 28, 14 23, 7 16 C18 29, 34 34, 58 35 Z"
          fill="url(#wingLeft)"
        />
        <path d="M56 36 C38 37, 25 34, 15 28 C28 34, 42 36, 56 36 Z" fill="#F4CE78" opacity="0.7" />
      </svg>

      <h1
        className={`font-display font-bold tracking-[0.06em] realm-gold-text leading-tight ${
          size === 'lg' ? 'text-[26px]' : 'text-[22px]'
        }`}
      >
        {title}
      </h1>

      {/* Right wing */}
      <svg viewBox="0 0 64 40" className="w-11 h-7 shrink-0 -scale-x-100 pointer-events-none" aria-hidden="true">
        <path
          d="M60 32 C42 28, 22 20, 4 5 C14 19, 25 26, 44 30 C24 28, 14 23, 7 16 C18 29, 34 34, 58 35 Z"
          fill="url(#wingLeft)"
        />
        <path d="M56 36 C38 37, 25 34, 15 28 C28 34, 42 36, 56 36 Z" fill="#F4CE78" opacity="0.7" />
      </svg>
    </div>

    {english && (
      <div className="mt-1 flex items-center gap-2 text-[10px] font-latin tracking-[0.22em] text-[#F2C66D]/80">
        <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#F2C66D]/70" />
        <span>{english}</span>
        <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#F2C66D]/70" />
      </div>
    )}

    {subtitle && (
      <p className="mt-1.5 text-xs text-[#D5CAE8] flex items-center justify-center gap-1.5">
        <span className="text-[#F2C66D] text-[10px]">✦</span>
        <span>{subtitle}</span>
        <span className="text-[#F2C66D] text-[10px]">✦</span>
      </p>
    )}
  </div>
);

/**
 * OrnamentDivider — Centered starlight divider ("✦ 发现更多精彩 ✦" / "✧ 难度选择 ✧")
 */
export const OrnamentDivider: React.FC<{
  label: string;
  className?: string;
}> = ({ label, className = '' }) => (
  <div className={`flex items-center justify-center gap-2.5 text-xs text-[#E7D8B6] font-medium ${className}`}>
    <span className="flex-1 max-w-[64px] h-px bg-gradient-to-r from-transparent via-[#F2C66D]/55 to-[#F2C66D]/85" />
    <span className="text-[#F2C66D] text-[10px]">✦</span>
    <span className="tracking-wider whitespace-nowrap">{label}</span>
    <span className="text-[#F2C66D] text-[10px]">✦</span>
    <span className="flex-1 max-w-[64px] h-px bg-gradient-to-l from-transparent via-[#F2C66D]/55 to-[#F2C66D]/85" />
  </div>
);

/**
 * RuneCircleBackdrop — Translucent celestial arcane rune circle behind centerpiece icons/cards
 */
export const RuneCircleBackdrop: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 240, className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    width={size}
    height={size}
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <defs>
      <radialGradient id="runeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#9B7BFF" stopOpacity="0.28" />
        <stop offset="60%" stopColor="#7C56E8" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#10111C" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="120" cy="120" r="114" fill="url(#runeGlow)" />
    <circle cx="120" cy="120" r="108" fill="none" stroke="rgba(242,198,109,0.28)" strokeWidth="1.2" />
    <circle
      cx="120"
      cy="120"
      r="94"
      fill="none"
      stroke="rgba(182,155,255,0.34)"
      strokeWidth="1"
      strokeDasharray="3 6"
    />
    <circle cx="120" cy="120" r="78" fill="none" stroke="rgba(242,198,109,0.24)" strokeWidth="1" />
    {/* 4-point compass stars */}
    <path d="M120 4 L124 14 L120 20 L116 14 Z" fill="#F5CE78" opacity="0.7" />
    <path d="M120 236 L124 226 L120 220 L116 226 Z" fill="#F5CE78" opacity="0.7" />
    <path d="M4 120 L14 116 L20 120 L14 124 Z" fill="#F5CE78" opacity="0.7" />
    <path d="M236 120 L226 116 L220 120 L226 124 Z" fill="#F5CE78" opacity="0.7" />
    {/* Subtle diagonal diamond */}
    <polygon
      points="120,26 214,120 120,214 26,120"
      fill="none"
      stroke="rgba(196,174,255,0.22)"
      strokeWidth="1"
    />
  </svg>
);

/**
 * ArcaneHeader — Top bar with glowing pointed back chevron, faint rune ring halo behind title, and right badge slot
 * Matches Observation, Quiz, Fail, Success, Collection, Leaderboard, Settings mockups.
 */
export const ArcaneHeader: React.FC<{
  title: string;
  subtitle?: string;
  leftStageLabel?: string;
  leftStageSub?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
}> = ({ title, subtitle, leftStageLabel, leftStageSub, onBack, rightSlot }) => (
  <header className="relative z-30 flex items-center justify-between gap-2 px-3.5 pt-3 pb-2.5 border-b border-[#F2C66D]/18 bg-gradient-to-b from-[#1A1838]/92 via-[#181734]/82 to-[#13142A]/75 backdrop-blur-md">
    {/* Faint centered rune arch behind header title */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden flex items-center justify-center"
    >
      <div className="w-40 h-40 rounded-full border border-[#B598FF]/20 bg-radial from-[#9B7BFF]/14 to-transparent -mt-6" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#F5CE78]/85 to-transparent" />
      <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 text-[9px] text-[#F5CE78]">◆</span>
    </div>

    {/* Left: Back chevron + optional stage badge */}
    <div className="relative z-10 flex items-center gap-2 min-w-0 shrink-0">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="返回"
          className="w-9 h-9 rounded-full flex items-center justify-center bg-[#232146]/75 border border-[#C7B3F2]/35 text-[#F6D98F] hover:border-[#F6D98F]/75 active:scale-90 transition-all cursor-pointer shrink-0 shadow-[0_0_12px_rgba(155,123,255,0.22)]"
        >
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
            <path d="M13 3.5 L6.5 10 L13 16.5 L10.6 10 Z" fill="currentColor" />
          </svg>
        </button>
      )}
      {leftStageLabel && (
        <div className="leading-tight min-w-0">
          <div className="text-xs font-bold text-[#F7DF9F] tracking-wide truncate">{leftStageLabel}</div>
          {leftStageSub && <div className="text-[10px] text-[#B8B4D4] truncate">{leftStageSub}</div>}
        </div>
      )}
    </div>

    {/* Center title */}
    <div className="relative z-10 flex-1 text-center min-w-0 px-1">
      <div className="inline-flex items-center justify-center gap-1.5 max-w-full">
        <span className="text-[#F2C66D]/75 text-[10px] shrink-0">✧</span>
        <h1 className="font-display text-[17px] font-bold tracking-wider realm-gold-purple-text truncate">
          {title}
        </h1>
        <span className="text-[#F2C66D]/75 text-[10px] shrink-0">✧</span>
      </div>
      {subtitle && <p className="text-[10px] text-[#BEB9D8] truncate mt-0.5">{subtitle}</p>}
    </div>

    {/* Right slot */}
    <div className="relative z-10 flex items-center justify-end gap-1.5 shrink-0 min-w-[36px]">
      {rightSlot}
    </div>
  </header>
);

/**
 * FantasyButton — Signature beveled purple-gold pointed crystal CTA button with 4-point star finials
 * Matches Home "开始记忆挑战 >", Map "进入挑战", Success "收藏并查看壁纸", Fail "重新挑战", Check-in "立即签到领取", Ad "观看视频领取", LevelUp "领取升级奖励".
 */
export const FantasyButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'purple' | 'gold' | 'slate';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  shimmer?: boolean;
  fullWidth?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}> = ({
  children,
  onClick,
  variant = 'purple',
  size = 'md',
  disabled = false,
  shimmer = true,
  fullWidth = false,
  className = '',
  type = 'button',
}) => {
  const heightCls =
    size === 'lg'
      ? 'min-h-[50px] px-7 py-3 text-[16px] font-bold tracking-wider'
      : size === 'sm'
      ? 'min-h-[36px] px-4 py-1.5 text-xs font-semibold'
      : 'min-h-[44px] px-5 py-2.5 text-sm font-bold tracking-wide';

  const bgStyle =
    variant === 'purple'
      ? 'bg-gradient-to-b from-[#9E79FF] via-[#7A52E8] to-[#5734B8] text-white border-[#F5D280] shadow-[0_0_24px_rgba(155,123,255,0.55),inset_0_1px_1px_rgba(255,255,255,0.55),inset_0_-3px_8px_rgba(45,20,112,0.7)]'
      : variant === 'gold'
      ? 'bg-gradient-to-b from-[#FCE199] via-[#EAB956] to-[#C28629] text-[#221506] border-[#FFF5D4] shadow-[0_0_22px_rgba(242,198,109,0.5),inset_0_1px_1px_rgba(255,255,255,0.65)]'
      : 'bg-gradient-to-b from-[#45446B]/90 via-[#2D2D4C]/95 to-[#21213A]/95 text-[#EAE8F7] border-[#B6A9DA]/55 shadow-[0_6px_18px_rgba(6,7,18,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.96] hover:brightness-110 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${heightCls} ${bgStyle} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {/* Inner shimmer overlay */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full overflow-hidden ${
          shimmer && !disabled && variant !== 'slate' ? 'btn-shimmer' : ''
        }`}
      >
        <span className="absolute inset-x-4 top-[2px] h-[38%] rounded-full bg-gradient-to-b from-white/30 to-transparent" />
      </span>

      {/* Left 4-point diamond star finial */}
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="pointer-events-none absolute -left-[7px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 drop-shadow-[0_0_6px_rgba(245,210,128,0.9)]"
      >
        <path
          d="M9 0 L11.5 6.5 L18 9 L11.5 11.5 L9 18 L6.5 11.5 L0 9 L6.5 6.5 Z"
          fill={variant === 'slate' ? '#C7BCE6' : '#FFF1BE'}
        />
      </svg>

      {/* Right 4-point diamond star finial */}
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="pointer-events-none absolute -right-[7px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 drop-shadow-[0_0_6px_rgba(245,210,128,0.9)]"
      >
        <path
          d="M9 0 L11.5 6.5 L18 9 L11.5 11.5 L9 18 L6.5 11.5 L0 9 L6.5 6.5 Z"
          fill={variant === 'slate' ? '#C7BCE6' : '#FFF1BE'}
        />
      </svg>

      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};

/**
 * ArcaneCountdownRing — Glowing gold-violet-cyan celestial ring with eye emblem & 4-point star tips
 * Directly matches Observation & Quiz mockups.
 */
export const ArcaneCountdownRing: React.FC<{
  remainingSeconds: number;
  totalSeconds: number;
  size?: number;
  label?: string;
}> = ({ remainingSeconds, totalSeconds, size = 114, label = '秒' }) => {
  const stroke = 5.5;
  const radius = (size - 24) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.max(0, Math.min(1, remainingSeconds / Math.max(1, totalSeconds)));
  const offset = circumference * (1 - ratio);
  const isUrgent = remainingSeconds <= 3;
  const isWarn = remainingSeconds <= 5 && remainingSeconds > 3;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${isUrgent ? 'anim-urgent' : ''}`}
      style={{ width: size + 24, height: size }}
    >
      {/* Ambient aura */}
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full pointer-events-none"
        style={{
          background: isUrgent
            ? 'radial-gradient(circle, rgba(240,120,131,0.28) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(164,122,255,0.26) 0%, rgba(242,198,109,0.08) 52%, transparent 74%)',
        }}
      />

      {/* Left & right diamond star finials */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1/2 -translate-y-1/2 text-[#F5D07E] text-xs drop-shadow-[0_0_8px_rgba(245,208,126,0.85)]"
      >
        ✦
      </span>
      <span
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[#F5D07E] text-xs drop-shadow-[0_0_8px_rgba(245,208,126,0.85)]"
      >
        ✦
      </span>

      <svg width={size} height={size} className="-rotate-90 drop-shadow-[0_0_12px_rgba(164,122,255,0.45)]">
        <defs>
          <linearGradient id="arcaneRingGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isUrgent ? '#FF9AA2' : '#FFE7A1'} />
            <stop offset="50%" stopColor={isUrgent ? '#F07883' : '#B189FF'} />
            <stop offset="100%" stopColor={isUrgent ? '#D94A5A' : '#6BE5DE'} />
          </linearGradient>
        </defs>
        {/* Outer fine gold decorative ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius + 6}
          fill="none"
          stroke="rgba(245,208,126,0.34)"
          strokeWidth="1"
        />
        {/* Inner track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="rgba(16,17,36,0.72)"
          stroke="rgba(205,190,255,0.16)"
          strokeWidth={stroke}
        />
        {/* Active luminous arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#arcaneRingGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 120ms linear' }}
        />
      </svg>

      {/* Right-rim glowing arcane eye badge (matches Observation & Quiz mockups) */}
      <div
        aria-hidden="true"
        className="absolute right-[10px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#1C193A] border border-[#DFC9FF]/75 flex items-center justify-center shadow-[0_0_12px_rgba(176,140,255,0.85)]"
      >
        <Eye className="w-3 h-3 text-[#F6D788]" />
      </div>

      {/* Center numerals */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`font-display font-bold leading-none ${
            size >= 100 ? 'text-[34px]' : 'text-[24px]'
          } ${
            isUrgent
              ? 'text-[#FF8A95] drop-shadow-[0_0_10px_rgba(240,120,131,0.7)]'
              : isWarn
              ? 'realm-gold-text'
              : 'realm-gold-purple-text'
          }`}
        >
          {String(Math.ceil(remainingSeconds)).padStart(2, '0')}
        </span>
        <span className="text-[10px] text-[#D2C9E8] mt-0.5 tracking-wide">{label}</span>
      </div>
    </div>
  );
};
