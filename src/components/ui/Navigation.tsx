import React from 'react';
import { Crosshair, Home, Images, Trophy, User } from 'lucide-react';
import { ScreenId } from '../../types/game';

interface NavTab {
  id: ScreenId;
  label: string;
  icon: React.ReactNode;
}

const PRIMARY_TABS: NavTab[] = [
  { id: 'home', label: '首页', icon: <Home className="w-5 h-5" /> },
  { id: 'levels', label: '挑战', icon: <Crosshair className="w-5 h-5" /> },
  { id: 'collection', label: '收藏馆', icon: <Images className="w-5 h-5" /> },
  { id: 'leaderboard', label: '排行榜', icon: <Trophy className="w-5 h-5" /> },
  { id: 'profile', label: '我的', icon: <User className="w-5 h-5" /> },
];

/**
 * BottomNav — Authentic WeChat Mini Game 5-tab bottom bar matching Mockups #3 & #10.
 * Always anchored inside the centered 9:16 portrait stage on both desktop and mobile.
 */
export const BottomNav: React.FC<{
  active: ScreenId;
  onNavigate: (id: ScreenId) => void;
  hasNewCollection?: boolean;
}> = ({ active, onNavigate, hasNewCollection = false }) => (
  <nav
    aria-label="主导航"
    className="sticky bottom-0 left-0 right-0 z-40 w-full bg-gradient-to-b from-[#232245]/92 to-[#13142A]/98 backdrop-blur-xl border-t border-[#C9B8F0]/25 rounded-t-2xl pb-safe shadow-[0_-8px_28px_rgba(6,7,20,0.65)]"
  >
    <div className="grid grid-cols-5 h-[62px]">
      {PRIMARY_TABS.map((tab) => {
        const isActive =
          active === tab.id ||
          (tab.id === 'profile' && (active === 'achievements' || active === 'settings')) ||
          (tab.id === 'home' && (active === 'checkin' || active === 'tasks')) ||
          (tab.id === 'leaderboard' && active === 'pk');

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={`relative flex flex-col items-center justify-center gap-1 cursor-pointer transition-all overflow-hidden ${
              isActive ? 'text-white' : 'text-[#A2A0C2] hover:text-[#DFDAFF]'
            }`}
          >
            {/* Active violet spotlight glow behind icon (matches Home & Collection mockups) */}
            {isActive && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1 bottom-0 top-0 bg-radial from-[#9B7BFF]/35 via-[#7B52E8]/15 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-[2.5px] rounded-full bg-gradient-to-r from-[#A585FF] via-[#F7D788] to-[#A585FF] shadow-[0_0_10px_rgba(180,145,255,0.95)]"
                />
              </>
            )}

            <span
              className={`relative z-10 transition-transform ${
                isActive
                  ? 'text-[#EFE4FF] drop-shadow-[0_0_12px_rgba(176,138,255,0.95)] scale-105'
                  : ''
              }`}
            >
              {tab.icon}
            </span>
            <span
              className={`relative z-10 text-[11px] leading-none whitespace-nowrap ${
                isActive ? 'font-bold text-[#F5ECFF]' : 'font-medium'
              }`}
            >
              {tab.label}
            </span>

            {tab.id === 'collection' && hasNewCollection && (
              <span className="absolute top-1.5 right-[22%] z-20 px-1 rounded-full bg-gradient-to-r from-[#FFE59C] to-[#E6AA44] text-[#221506] text-[8px] font-bold leading-tight shadow">
                新
              </span>
            )}
          </button>
        );
      })}
    </div>
  </nav>
);

export const DesktopSidebar: React.FC<{
  active: ScreenId;
  onNavigate: (id: ScreenId) => void;
  hasNewCollection?: boolean;
  unclaimedTasks?: number;
  canCheckInToday?: boolean;
}> = () => null;
