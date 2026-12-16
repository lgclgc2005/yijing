import React from 'react';
import { Coins, Plus, Settings, Sparkles } from 'lucide-react';
import { RARITY_CONFIG } from '../../config/gameConfig';
import { Rarity } from '../../types/game';
import { ArcaneCountdownRing, ArcaneHeader, FantasyButton } from './OrnateKit';

/* GlassCard */
export const GlassCard: React.FC<{
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'subtle';
  className?: string;
  onClick?: () => void;
}> = ({ children, variant = 'default', className = '', onClick }) => {
  const base =
    variant === 'gold'
      ? 'realm-glass-gold'
      : variant === 'subtle'
      ? 'bg-[#21223E]/72 border border-[#B9A9E0]/20'
      : 'realm-glass';
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl ${base} ${
        onClick ? 'cursor-pointer transition-transform duration-150 active:scale-[0.985]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

/* GradientButton — delegates to FantasyButton for authentic pointed crystal-gold game chrome */
export const GradientButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'gold' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  shimmer?: boolean;
  fullWidth?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  shimmer = false,
  fullWidth = false,
  className = '',
  type = 'button',
}) => {
  if (variant === 'ghost') {
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#D2C9E8] hover:text-[#F6D788] transition-colors cursor-pointer disabled:opacity-45 ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <FantasyButton
      type={type}
      disabled={disabled}
      onClick={onClick}
      variant={variant === 'primary' ? 'purple' : variant === 'gold' ? 'gold' : 'slate'}
      size={size}
      shimmer={shimmer || variant === 'primary'}
      fullWidth={fullWidth}
      className={className}
    >
      {children}
    </FantasyButton>
  );
};

/* RarityBadge */
export const RarityBadge: React.FC<{
  rarity: Rarity;
  showLabel?: boolean;
  className?: string;
}> = ({ rarity, showLabel = true, className = '' }) => {
  const cfg = RARITY_CONFIG[rarity];
  const styleMap: Record<Rarity, string> = {
    N: 'bg-[#2C2F45]/92 border-[#A6A8BC]/55 text-[#E3E5F2]',
    R: 'bg-gradient-to-r from-[#1D4B7A]/95 to-[#2D75B6]/92 border-[#7CC4FA]/75 text-[#E8F6FF]',
    SR: 'bg-gradient-to-r from-[#5A30A6]/95 to-[#8D5CF5]/92 border-[#D2B6FF]/80 text-[#F7EEFF]',
    SSR: 'bg-gradient-to-r from-[#9C6A22]/95 via-[#C9913B]/95 to-[#8A5A1C]/95 border-[#FFE6A1]/90 text-[#FFF8DE] shadow-[0_0_12px_rgba(242,198,109,0.5)]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-wide whitespace-nowrap shrink-0 backdrop-blur-sm ${styleMap[rarity]} ${className}`}
    >
      <span className="font-latin">{cfg.id}</span>
      {showLabel && <span>{cfg.label}</span>}
    </span>
  );
};

/* LevelBadge */
export const LevelBadge: React.FC<{ level: number; title?: string }> = ({ level, title }) => (
  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5D280] whitespace-nowrap">
    <span className="font-num font-bold">LV.{String(level).padStart(2, '0')}</span>
    {title && <span className="text-[#E6D6A7] font-medium">{title}</span>}
  </span>
);

/* ExpProgress */
export const ExpProgress: React.FC<{
  current: number;
  max: number;
  percent: number;
  compact?: boolean;
}> = ({ current, max, percent, compact = false }) => (
  <div className="w-full">
    <div
      className={`relative w-full ${
        compact ? 'h-[14px]' : 'h-[18px]'
      } rounded-full bg-[#101228]/90 border border-[#C6B3F0]/30 overflow-hidden`}
    >
      <div
        className="h-full rounded-full realm-progress-fill transition-all duration-700 ease-out"
        style={{ width: `${Math.max(6, Math.min(100, percent))}%` }}
      />
      <div className="absolute inset-0 flex items-center justify-center text-[9px] font-num font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
        {current} / {max} EXP
      </div>
    </div>
  </div>
);

/* CoinDisplay — Matches Home top-right golden coin pill */
export const CoinDisplay: React.FC<{
  coins: number;
  onClick?: () => void;
}> = ({ coins, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-gradient-to-b from-[#2A294B]/90 to-[#1B1B36]/95 border border-[#C6B4EC]/35 hover:border-[#F2C66D]/75 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(6,7,18,0.45)]"
    aria-label={`金币 ${coins}，查看获取说明`}
  >
    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#F2C66D] to-[#C28425] flex items-center justify-center shadow-[0_0_8px_rgba(242,198,109,0.65)]">
      <Coins className="w-3 h-3 text-[#4C2B05]" />
    </span>
    <span className="font-num text-sm font-bold text-white">{coins.toLocaleString()}</span>
    <span className="w-4 h-4 rounded-full bg-[#3A3566] border border-[#C6B4EC]/40 flex items-center justify-center">
      <Plus className="w-3 h-3 text-[#E6DCFF]" />
    </span>
  </button>
);

/* GameHeader — Delegates to ArcaneHeader for authentic RPG consistency */
export const GameHeader: React.FC<{
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
  onSettings?: () => void;
}> = ({ title, subtitle, onBack, rightSlot, onSettings }) => (
  <ArcaneHeader
    title={title}
    subtitle={subtitle}
    onBack={onBack}
    rightSlot={
      <>
        {rightSlot}
        {onSettings && (
          <button
            type="button"
            onClick={onSettings}
            aria-label="游戏设置"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#232146]/80 border border-[#C7B3F2]/35 text-[#D8D0EC] hover:text-[#F6D98F] hover:border-[#F6D98F]/70 active:scale-90 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        )}
      </>
    }
  />
);

/* ProgressIndicator — Matches Quiz & Correct Feedback 5-node luminous purple-gold timeline */
export const ProgressIndicator: React.FC<{
  total: number;
  currentIndex: number;
  results: Array<'correct' | 'wrong' | 'pending'>;
}> = ({ total, currentIndex, results }) => (
  <div className="flex flex-col items-center gap-2" role="status" aria-label={`第 ${currentIndex + 1} 题，共 ${total} 题`}>
    <div className="text-xs font-medium tracking-wider text-[#F4D99B]">
      第 <span className="font-num font-bold">{currentIndex + 1}</span> / {total} 题
    </div>
    <div className="flex items-center justify-center">
      {Array.from({ length: total }).map((_, idx) => {
        const st = results[idx] ?? 'pending';
        const isActive = idx === currentIndex;
        const isPast = idx < currentIndex;
        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-1">
              <div
                className={`relative w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                  st === 'correct'
                    ? 'bg-[#2C2642] border-[2px] border-[#F5CE78] shadow-[0_0_12px_rgba(245,206,120,0.65)]'
                    : st === 'wrong'
                    ? 'bg-[#3A1E2A] border-[2px] border-[#F07883] shadow-[0_0_10px_rgba(240,120,131,0.5)]'
                    : isActive
                    ? 'bg-[#3C2B73] border-[2px] border-[#F5CE78] shadow-[0_0_16px_rgba(182,140,255,0.9)] scale-110'
                    : 'bg-[#1D1E38] border border-white/25'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    st === 'correct'
                      ? 'bg-[#FFE59E]'
                      : st === 'wrong'
                      ? 'bg-[#F07883]'
                      : isActive
                      ? 'bg-gradient-to-br from-[#FFF3C4] to-[#C69BFF]'
                      : 'bg-white/25'
                  }`}
                />
              </div>
              <span
                className={`text-[10px] font-num leading-none ${
                  isActive || st === 'correct' ? 'text-[#F5D280] font-bold' : 'text-[#918FAF]'
                }`}
              >
                {idx + 1}
              </span>
            </div>
            {idx < total - 1 && (
              <div
                className={`h-[2px] w-8 -mt-3.5 transition-colors duration-300 ${
                  isPast
                    ? 'bg-gradient-to-r from-[#9B7BFF] to-[#F5CE78] shadow-[0_0_8px_rgba(180,145,255,0.75)]'
                    : 'bg-white/16'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  </div>
);

/* RewardItem */
export const RewardItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}> = ({ icon, label, value, highlight = false }) => (
  <div
    className={`relative flex flex-col items-center justify-center p-2.5 rounded-xl border text-center ${
      highlight
        ? 'bg-gradient-to-b from-[#493A58]/80 to-[#221F3B]/90 border-[#F2C66D]/60 shadow-[0_0_18px_rgba(242,198,109,0.2)]'
        : 'bg-gradient-to-b from-[#2A2B4C]/75 to-[#1B1D38]/88 border-[#C4B2EA]/28'
    }`}
  >
    <div className="mb-1 text-[#F5D07E]">{icon}</div>
    <div className="font-num text-sm font-bold text-[#FFF3D1]">{value}</div>
    <div className="text-[10px] text-[#BDB9D6] mt-0.5">{label}</div>
  </div>
);

/* CountdownRing — Delegates to ArcaneCountdownRing */
export const CountdownRing: React.FC<{
  remainingSeconds: number;
  totalSeconds: number;
  size?: number;
  label?: string;
}> = (props) => <ArcaneCountdownRing {...props} />;

/* LoadingOverlay */
export const LoadingOverlay: React.FC<{ visible: boolean; text?: string }> = ({
  visible,
  text = '记忆加载中...',
}) => {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090A18]/80 backdrop-blur-sm">
      <div className="realm-glass-gold px-6 py-5 rounded-2xl flex flex-col items-center gap-3">
        <Sparkles className="w-7 h-7 text-[#F2C66D] animate-spin" />
        <span className="text-sm text-[#EFE6FF]">{text}</span>
      </div>
    </div>
  );
};
