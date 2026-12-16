import React from 'react';

interface PlayerAvatarProps {
  avatarId?: string;
  frame?: 'default' | 'celestial' | 'starlight' | 'legend' | 'gold' | 'silver' | 'bronze';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  level?: number;
  showStarPoints?: boolean;
  showWings?: boolean;
  className?: string;
}

const AVATAR_IMAGE_MAP: Record<string, string> = {
  av_traveler: '/assets/game/av_traveler.jpg',
  av_elf: '/assets/game/av_elf.jpg',
  av_knight: '/assets/game/av_knight.jpg',
  av_mage: '/assets/game/av_mage.jpg',
  av_aurora: '/assets/game/av_aurora.jpg',
  av_cloud: '/assets/game/av_cloud.jpg',
  av_wind: '/assets/game/av_wind.jpg',
  av_star: '/assets/game/av_star.jpg',
  av_artist: '/assets/game/av_cloud.jpg',
  av_sakura: '/assets/game/av_wind.jpg',
  av_fairy: '/assets/game/av_elf.jpg',
};

const SIZE_MAP = {
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-[76px] h-[76px]',
  xl: 'w-[92px] h-[92px]',
};

const FRAME_COLORS: Record<string, { outer: string; glow: string; badgeBorder: string }> = {
  default: {
    outer: 'border-[#B69BFF]/85',
    glow: 'shadow-[0_0_16px_rgba(155,123,255,0.45)]',
    badgeBorder: 'border-[#C8B2FF]/80',
  },
  celestial: {
    outer: 'border-[#79E2DC]/90',
    glow: 'shadow-[0_0_20px_rgba(94,217,209,0.5)]',
    badgeBorder: 'border-[#79E2DC]/85',
  },
  starlight: {
    outer: 'border-[#F4CE7A]',
    glow: 'shadow-[0_0_24px_rgba(242,198,109,0.55)]',
    badgeBorder: 'border-[#F4CE7A]',
  },
  legend: {
    outer: 'border-[#FFE08A]',
    glow: 'shadow-[0_0_28px_rgba(242,198,109,0.72)]',
    badgeBorder: 'border-[#FFE08A]',
  },
  gold: {
    outer: 'border-[#F7D378]',
    glow: 'shadow-[0_0_28px_rgba(242,198,109,0.68)]',
    badgeBorder: 'border-[#F7D378]',
  },
  silver: {
    outer: 'border-[#DDE6F5]',
    glow: 'shadow-[0_0_22px_rgba(216,228,248,0.48)]',
    badgeBorder: 'border-[#DDE6F5]',
  },
  bronze: {
    outer: 'border-[#E0A06A]',
    glow: 'shadow-[0_0_20px_rgba(217,138,76,0.48)]',
    badgeBorder: 'border-[#E0A06A]',
  },
};

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  avatarId = 'av_traveler',
  frame = 'default',
  size = 'md',
  level,
  showStarPoints = false,
  showWings = false,
  className = '',
}) => {
  const imgSrc = AVATAR_IMAGE_MAP[avatarId] || AVATAR_IMAGE_MAP.av_traveler;
  const f = FRAME_COLORS[frame] || FRAME_COLORS.default;
  const wingFill =
    frame === 'gold' || frame === 'legend' || frame === 'starlight'
      ? '#F5CF76'
      : frame === 'silver'
      ? '#DCE7FA'
      : '#D99E6A';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${SIZE_MAP[size]} ${className}`}>
      {/* Optional angelic metallic wings (Leaderboard podium & PK) */}
      {showWings && (
        <svg
          viewBox="0 0 180 110"
          className="absolute -inset-x-6 -top-2 w-[calc(100%+48px)] h-[calc(100%+16px)] pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`wing_${frame}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF7DE" />
              <stop offset="55%" stopColor={wingFill} />
              <stop offset="100%" stopColor="#5D4428" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          {/* Left wing */}
          <path
            d="M46 68 C22 62, 10 42, 8 18 C22 28, 30 34, 44 40 C26 42, 18 32, 14 24 C16 48, 28 60, 48 64 Z"
            fill={`url(#wing_${frame})`}
            opacity="0.92"
          />
          <path
            d="M48 76 C26 76, 15 62, 12 46 C24 54, 34 58, 46 60 Z"
            fill={`url(#wing_${frame})`}
            opacity="0.72"
          />
          {/* Right wing */}
          <path
            d="M134 68 C158 62, 170 42, 172 18 C158 28, 150 34, 136 40 C154 42, 162 32, 166 24 C164 48, 152 60, 132 64 Z"
            fill={`url(#wing_${frame})`}
            opacity="0.92"
          />
          <path
            d="M132 76 C154 76, 165 62, 168 46 C156 54, 146 58, 134 60 Z"
            fill={`url(#wing_${frame})`}
            opacity="0.72"
          />
        </svg>
      )}

      {/* Optional 4-point celestial star frame (Profile / Friend PK) */}
      {showStarPoints && (
        <svg
          viewBox="0 0 120 120"
          className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(242,198,109,0.55)" strokeWidth="1.2" />
          <polygon points="60,2 65,16 60,21 55,16" fill="#F8D88A" />
          <polygon points="60,118 65,104 60,99 55,104" fill="#F8D88A" />
          <polygon points="2,60 16,55 21,60 16,65" fill="#F8D88A" />
          <polygon points="118,60 104,55 99,60 104,65" fill="#F8D88A" />
        </svg>
      )}

      {/* Main circular portrait */}
      <div
        className={`relative z-10 w-full h-full rounded-full overflow-hidden border-2 ${f.outer} ${f.glow} bg-[#181A32] p-[2px]`}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#14162B]">
          <img
            src={imgSrc}
            alt="玩家头像"
            draggable={false}
            className="w-full h-full object-cover scale-[1.06] select-none"
          />
        </div>
      </div>

      {typeof level === 'number' && (
        <span
          className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 z-20 px-2 py-0.5 rounded-full bg-gradient-to-b from-[#2E294D] to-[#17162B] border ${f.badgeBorder} text-[10px] font-num font-bold text-[#F7D788] leading-none shadow-[0_2px_10px_rgba(0,0,0,0.65)] whitespace-nowrap`}
        >
          LV.{String(level).padStart(2, '0')}
        </span>
      )}
    </div>
  );
};
