import React from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  Crown,
  Eye,
  Flame,
  Gem,
  Heart,
  Image as ImageIcon,
  Lock,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import { CollectionRecord, Rarity, ToastItem, Wallpaper } from '../../types/game';
import { WallpaperCanvas } from '../WallpaperCanvas';
import { RarityBadge } from './Primitives';

const CARD_BORDER: Record<Rarity, string> = {
  N: 'border-[#A6A8BC]/40',
  R: 'border-[#64B5F6]/55',
  SR: 'border-[#B68DFF]/70 shadow-[0_0_16px_rgba(155,123,255,0.25)]',
  SSR: 'border-[#F5CE78]/85 shadow-[0_0_20px_rgba(242,198,109,0.28)]',
};

/* WallpaperCard — Matches Mockup #10 ("我的收藏馆") */
export const WallpaperCard: React.FC<{
  wallpaper: Wallpaper;
  record?: CollectionRecord;
  onClick: () => void;
  onToggleFavorite?: (e: React.MouseEvent) => void;
  compact?: boolean;
}> = ({ wallpaper, record, onClick, onToggleFavorite, compact = false }) => {
  const unlocked = Boolean(record);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full text-left rounded-2xl overflow-hidden border-[1.5px] transition-all duration-200 active:scale-[0.97] cursor-pointer ${
        unlocked ? CARD_BORDER[wallpaper.rarity] : 'border-[#C5B3EB]/24'
      } bg-[#181A30]`}
    >
      <div className={`relative w-full ${compact ? 'aspect-[4/3]' : 'aspect-[1/1.05]'} overflow-hidden`}>
        <WallpaperCanvas
          wallpaperId={wallpaper.wallpaperId}
          locked={!unlocked}
          width={360}
          height={compact ? 270 : 380}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E20]/96 via-[#121329]/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1.5">
          <RarityBadge rarity={wallpaper.rarity} showLabel={!compact} />
          {record?.isNew && (
            <span className="px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFE59C] to-[#E9AF47] text-[#221506] text-[9px] font-bold tracking-wider shadow">
              NEW
            </span>
          )}
        </div>

        {/* Locked center golden padlock */}
        {!unlocked && (
          <div className="absolute inset-0 flex items-center justify-center pb-5 pointer-events-none">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#3A3256]/75 to-[#1B1934]/85 border border-[#F5CE78]/55 flex items-center justify-center backdrop-blur-sm shadow-[0_0_16px_rgba(242,198,109,0.28)]">
              <Lock className="w-5 h-5 text-[#F7D686]" />
            </div>
          </div>
        )}

        {/* Bottom caption */}
        <div className="absolute bottom-0 inset-x-0 px-2.5 py-2 flex items-end justify-between gap-1.5">
          <div className="min-w-0">
            <div className="font-bold text-[13px] text-white truncate leading-snug">{wallpaper.title}</div>
            <div className="text-[10px] text-[#BEB9D8] truncate mt-0.5">
              {unlocked ? '已解锁' : `未解锁 · 挑战第 ${String(wallpaper.stageNumber).padStart(2, '0')} 关`}
            </div>
          </div>
          {unlocked && onToggleFavorite && (
            <span
              role="button"
              tabIndex={0}
              aria-label={record?.isFavorite ? '取消收藏' : '设为收藏'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(e);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.stopPropagation();
                  onToggleFavorite(e as unknown as React.MouseEvent);
                }
              }}
              className="w-7 h-7 rounded-full bg-[#131428]/65 border border-white/18 flex items-center justify-center shrink-0 hover:scale-110 transition-transform"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  record?.isFavorite ? 'fill-[#FF7DA8] text-[#FF7DA8]' : 'text-white/80'
                }`}
              />
            </span>
          )}
        </div>
      </div>
    </button>
  );
};

/* AchievementBadge — Matches Mockup #14 ornate octagonal gold/purple medallions */
const ACH_ICONS: Record<string, React.ReactNode> = {
  star: <Star className="w-5 h-5" />,
  eye: <Eye className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  zap: <Zap className="w-5 h-5" />,
  book: <BookOpen className="w-5 h-5" />,
  image: <ImageIcon className="w-5 h-5" />,
  crown: <Crown className="w-5 h-5" />,
  gem: <Gem className="w-5 h-5" />,
  calendar: <Calendar className="w-5 h-5" />,
  flame: <Flame className="w-5 h-5" />,
  compass: <Compass className="w-5 h-5" />,
};

export const AchievementBadge: React.FC<{
  icon: string;
  unlocked: boolean;
  claimed?: boolean;
}> = ({ icon, unlocked, claimed }) => (
  <div
    className={`relative w-12 h-12 rounded-full flex items-center justify-center border-2 shrink-0 transition-all ${
      unlocked
        ? claimed
          ? 'bg-gradient-to-br from-[#F7D788]/35 via-[#C48B32]/40 to-[#5E3E14]/55 border-[#F7D788] text-[#FFF1C4] shadow-[0_0_18px_rgba(242,198,109,0.42)]'
          : 'bg-gradient-to-br from-[#B592FF]/45 via-[#6E44D9]/55 to-[#37207A]/70 border-[#F7D788] text-[#FFF4CE] shadow-[0_0_18px_rgba(155,123,255,0.5)] anim-badge-flip'
        : 'bg-gradient-to-b from-[#2A2C48] to-[#1A1B32] border-[#666988]/45 text-[#757896]'
    }`}
  >
    <span
      aria-hidden="true"
      className="absolute inset-[3px] rounded-full border border-white/15 pointer-events-none"
    />
    {unlocked ? ACH_ICONS[icon] ?? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
  </div>
);

/* ModalPanel */
export const ModalPanel: React.FC<{
  open: boolean;
  onClose?: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
  goldBorder?: boolean;
}> = ({ open, onClose, title, children, maxWidthClass = 'max-w-[396px]', goldBorder = false }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 bg-[#060714]/82 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${maxWidthClass} max-h-[92vh] overflow-y-auto rounded-3xl p-4 sm:p-5 anim-fade-scale ${
          goldBorder ? 'realm-glass-gold' : 'realm-glass'
        }`}
      >
        {(title || onClose) && (
          <div className="flex items-center justify-between gap-3 mb-3">
            {title ? (
              <h2 className="font-display text-lg font-bold realm-gold-text">{title}</h2>
            ) : (
              <span />
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭弹窗"
                className="w-8 h-8 rounded-full bg-[#1C1D38]/90 border border-[#C6B3EF]/35 flex items-center justify-center text-[#CFC8E8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

/* ToastMessage stack */
export const ToastStack: React.FC<{ toasts: ToastItem[] }> = ({ toasts }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] flex flex-col items-center gap-2 pointer-events-none w-[90vw] max-w-[380px]">
      {toasts.map((t) => {
        const cls =
          t.tone === 'gold'
            ? 'border-[#F2C66D]/80 bg-[#2C223B]/95 text-[#FFEBA8]'
            : t.tone === 'success'
            ? 'border-[#65D9A1]/75 bg-[#152E2A]/95 text-[#A8F5CF]'
            : t.tone === 'error'
            ? 'border-[#F07883]/75 bg-[#351A25]/95 text-[#FFBAC2]'
            : 'border-[#A78BFF]/60 bg-[#1D1E3B]/95 text-white';
        return (
          <div
            key={t.id}
            className={`px-4 py-2 rounded-full border text-xs font-medium shadow-xl backdrop-blur-md anim-fade-up text-center ${cls}`}
          >
            {t.message}
          </div>
        );
      })}
    </div>
  );
};
