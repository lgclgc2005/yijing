import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CalendarCheck,
  ChevronRight,
  Image as ImageIcon,
  ListChecks,
  Settings,
  Sparkles,
  Star,
  Swords,
} from 'lucide-react';
import { DIFFICULTY_CONFIG } from '../config/gameConfig';
import {
  FEATURED_WALLPAPER_ID,
  RECOMMENDED_WALLPAPER_IDS,
  WALLPAPER_MAP,
  WALLPAPERS,
} from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import {
  CoinDisplay,
  ExpProgress,
  FantasyButton,
  LevelBadge,
  OrnamentDivider,
  PlayerAvatar,
  RarityBadge,
} from '../components/ui';
import { getTodayKey, ProgressionSystem } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';

export const HomeScene: React.FC = () => {
  const {
    profile,
    collection,
    dailyTasks,
    checkIn,
    selectedDifficulty,
    navigate,
    openWallpaperPreview,
    openCodexDetail,
    setCoinInfoOpen,
    setSelectedStageId,
  } = useGame();

  const [launching, setLaunching] = useState(false);

  const expInfo = ProgressionSystem.getExpProgress(profile.exp);
  const featured = WALLPAPER_MAP[FEATURED_WALLPAPER_ID];
  const unlockedCount = Object.keys(collection).length;
  const unclaimedTasks = dailyTasks.filter((t) => !t.claimed && t.progress >= t.target).length;
  const canCheckIn = checkIn.lastClaimDate !== getTodayKey();
  const diffCfg = DIFFICULTY_CONFIG[selectedDifficulty];

  const handleHeroStart = () => {
    setLaunching(true);
    setSelectedStageId(featured.wallpaperId);
    window.setTimeout(() => {
      setLaunching(false);
      navigate('levels');
    }, 160);
  };

  const handleOpenWallpaper = (id: string) => {
    if (collection[id]) {
      openWallpaperPreview(id);
    } else {
      openCodexDetail(id);
    }
  };

  const todayDisplay = (() => {
    const d = new Date();
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  })();

  return (
    <div className="flex-1 flex flex-col px-3.5 pt-3 pb-4 space-y-3.5 anim-fade-up">
      {/* Top Player Status Bar (Matches Mockup #3) */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('profile')}
          className="flex items-center gap-2.5 min-w-0 text-left group cursor-pointer"
        >
          <PlayerAvatar avatarId={profile.avatarId} frame={profile.avatarFrame} size="md" />
          <div className="min-w-0">
            <div className="font-semibold text-[15px] text-white leading-tight truncate group-hover:text-[#F5D280] transition-colors">
              {profile.nickname}
            </div>
            <div className="mt-0.5">
              <LevelBadge level={profile.level} title={profile.title} />
            </div>
            <div className="mt-1 w-[132px]">
              <ExpProgress
                current={expInfo.expIntoLevel}
                max={expInfo.nextLevelExp - expInfo.currentLevelExp}
                percent={expInfo.percent}
                compact
              />
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <CoinDisplay coins={profile.coins} onClick={() => setCoinInfoOpen(true)} />
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="游戏设置"
            className="w-9 h-9 rounded-full bg-gradient-to-b from-[#2C2A4F]/90 to-[#1B1B36]/95 border border-[#C6B4EC]/35 flex items-center justify-center text-[#DCD6F2] hover:text-[#F5D280] hover:border-[#F5D280]/70 transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Luminous Brand Emblem with Orbital Ring (Matches Mockup #3) */}
      <div className="relative text-center pt-0.5 pb-0.5 select-none">
        <div className="relative inline-flex items-center justify-center">
          {/* Glowing orbital ellipse */}
          <svg
            viewBox="0 0 220 70"
            className="absolute w-[205px] h-[64px] pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orbitGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9B7BFF" stopOpacity="0.1" />
                <stop offset="30%" stopColor="#E4C8FF" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#C88EFF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#9B7BFF" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <ellipse
              cx="110"
              cy="37"
              rx="96"
              ry="20"
              transform="rotate(-8 110 37)"
              fill="none"
              stroke="url(#orbitGrad)"
              strokeWidth="1.6"
            />
            <circle cx="176" cy="24" r="2.2" fill="#FFF2C4" />
            <circle cx="38" cy="48" r="1.8" fill="#DFC8FF" />
          </svg>
          <h1 className="relative z-10 font-display text-[36px] font-bold tracking-[0.12em] realm-purple-text leading-none py-1">
            忆境
          </h1>
        </div>
        <div className="flex items-center justify-center gap-2 text-[11px] font-latin tracking-[0.22em] text-[#E6DAFF]/90 mt-0.5">
          <span className="w-5 h-px bg-gradient-to-r from-transparent to-[#D4C3FA]" />
          <span>MEMORY REALM</span>
          <span className="w-5 h-px bg-gradient-to-l from-transparent to-[#D4C3FA]" />
        </div>
        <p className="text-[11px] text-[#C6C0DF] mt-1 flex items-center justify-center gap-1.5">
          <span className="text-[#B89BFF] text-[9px]">✦</span>
          <span>记住每一个细节，收藏每一片美好。</span>
          <span className="text-[#B89BFF] text-[9px]">✦</span>
        </p>
      </div>

      {/* Featured Today Wallpaper Card (Matches Mockup #3) */}
      <div
        onClick={() => handleOpenWallpaper(featured.wallpaperId)}
        className={`relative w-full aspect-[16/12.2] rounded-2xl overflow-hidden border-[1.5px] border-[#F5CE78]/85 shadow-[0_0_26px_rgba(242,198,109,0.22),0_12px_30px_rgba(5,6,18,0.6)] cursor-pointer transition-transform duration-200 ${
          launching ? 'scale-[1.02]' : 'active:scale-[0.985]'
        }`}
      >
        <WallpaperCanvas wallpaperId={featured.wallpaperId} width={720} height={540} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1024]/92 via-transparent to-[#12122A]/28" />

        {/* Top-left Gold Star Ribbon "今日精选" */}
        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 pr-3 pl-1 py-0.5 rounded-full bg-gradient-to-r from-[#8B5D1E]/92 via-[#B58234]/88 to-[#5E4124]/75 border border-[#FFE59E]/85 backdrop-blur-sm shadow-lg">
          <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF4C8] via-[#F4CA6C] to-[#BA7D22] flex items-center justify-center shadow">
            <Star className="w-3.5 h-3.5 fill-[#FFF9E4] text-[#8E5610]" />
          </span>
          <span className="text-xs font-bold text-[#FFF7DE] tracking-wider">今日精选</span>
        </div>

        {/* Top-right SSR + Date */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <span className="font-latin italic font-extrabold text-xl tracking-wide realm-gold-text drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            {featured.rarity}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#131428]/70 border border-white/20 text-[11px] font-num text-white/95 backdrop-blur-sm">
            <Calendar className="w-3 h-3 text-[#F5D280]" />
            {todayDisplay}
          </span>
        </div>

        {/* Bottom Caption */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-[22px] font-bold text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              {featured.title}
            </h2>
            <p className="text-[11px] text-[#E4DFEF] mt-0.5 drop-shadow">{featured.subtitle}</p>
            <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1C1A38]/80 border border-[#C6B0FF]/35 text-[10px] text-[#DFD3FF]">
              <Sparkles className="w-2.5 h-2.5 text-[#B692FF]" />
              <span>{featured.category} · {featured.rarity}</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#141428]/70 border border-[#F5CE78]/40 text-xs font-num font-bold text-[#FFE8A6] backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 fill-[#F5CE78] text-[#F5CE78]" />
            {featured.collectCountDisplay}
          </div>
        </div>
      </div>

      {/* Primary Fantasy CTA Button (Matches Mockup #3) */}
      <div className="space-y-1.5 px-2">
        <FantasyButton size="lg" fullWidth shimmer onClick={handleHeroStart}>
          <span className="text-[#FFE9A6] text-base">✦</span>
          <span className="text-[17px] tracking-[0.08em]">开始记忆挑战</span>
          <ChevronRight className="w-5 h-5" />
        </FantasyButton>
        <div className="flex items-center justify-center gap-2 text-[11px] text-[#C8C3E0]">
          <span className="w-6 h-px bg-gradient-to-r from-transparent to-[#9B7BFF]/60" />
          <span>观察 {diffCfg.observeSeconds} 秒 · 回答 5 道题 · 解锁高清壁纸</span>
          <span className="w-6 h-px bg-gradient-to-l from-transparent to-[#9B7BFF]/60" />
        </div>
      </div>

      {/* 3-Card Today Stats Strip (Matches Mockup #3) */}
      <div className="grid grid-cols-3 gap-2">
        <div className="realm-glass rounded-xl px-2.5 py-2 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#DFD2FF] shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] text-[#B8B4D4] leading-none">今日挑战</div>
            <div className="font-num text-sm font-bold text-white mt-1 leading-none">
              {profile.dailyChallengesToday}
              <span className="text-[11px] text-[#A29EC2] font-normal"> / 5</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('collection')}
          className="realm-glass rounded-xl px-2.5 py-2 flex items-center gap-2 text-left cursor-pointer hover:border-[#F5CE78]/50 transition-colors"
        >
          <ImageIcon className="w-4 h-4 text-[#DFD2FF] shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] text-[#B8B4D4] leading-none">已解锁</div>
            <div className="font-num text-sm font-bold text-white mt-1 leading-none">
              {unlockedCount}
              <span className="text-[10px] text-[#A29EC2] font-normal"> / {WALLPAPERS.length}</span>
            </div>
          </div>
        </button>

        <div className="realm-glass rounded-xl px-2.5 py-2 flex items-center gap-2">
          <Star className="w-4 h-4 fill-[#F5CE78] text-[#F5CE78] shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] text-[#B8B4D4] leading-none">今日经验</div>
            <div className="font-num text-sm font-bold text-[#FFE8A3] mt-1 leading-none truncate">
              +{profile.dailyExpToday}
              <span className="text-[9px] text-[#C8C3E0] ml-0.5">EXP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Discover More 3-Column Strip (Matches Mockup #3) */}
      <section className="space-y-2">
        <OrnamentDivider label="发现更多精彩" />

        <div className="grid grid-cols-3 gap-2">
          {RECOMMENDED_WALLPAPER_IDS.map((id) => {
            const wp = WALLPAPER_MAP[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleOpenWallpaper(id)}
                className="group relative aspect-[16/11.5] rounded-xl overflow-hidden border border-[#C6B3EF]/35 hover:border-[#F5CE78]/75 transition-all active:scale-[0.96] cursor-pointer text-left shadow-[0_6px_16px_rgba(6,7,18,0.45)]"
              >
                <WallpaperCanvas
                  wallpaperId={wp.wallpaperId}
                  locked={false}
                  variant="thumb"
                  width={260}
                  height={180}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E20]/90 via-transparent to-transparent" />
                <div className="absolute bottom-1.5 left-1.5 right-1.5 flex items-center justify-between gap-1">
                  <span className="text-[11px] font-bold text-white truncate drop-shadow">
                    {wp.title}
                  </span>
                  <RarityBadge rarity={wp.rarity} showLabel={false} className="!px-1.5 !py-0 !text-[9px]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact 1-Tap Activity Portals (Check-in / Daily Tasks / Friend PK / Achievements) */}
      <div className="grid grid-cols-4 gap-1.5 pt-0.5">
        <button
          type="button"
          onClick={() => navigate('checkin')}
          className="relative realm-glass rounded-xl py-2 px-1 flex flex-col items-center gap-1 hover:border-[#F5CE78]/60 active:scale-95 transition-all cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4 text-[#F5CE78]" />
          <span className="text-[10px] text-[#E6E2F5] whitespace-nowrap">每日签到</span>
          {canCheckIn && (
            <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-[#65D9A1] shadow-[0_0_6px_#65D9A1]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => navigate('tasks')}
          className="relative realm-glass rounded-xl py-2 px-1 flex flex-col items-center gap-1 hover:border-[#B692FF]/65 active:scale-95 transition-all cursor-pointer"
        >
          <ListChecks className="w-4 h-4 text-[#B692FF]" />
          <span className="text-[10px] text-[#E6E2F5] whitespace-nowrap">每日任务</span>
          {unclaimedTasks > 0 && (
            <span className="absolute top-1 right-1.5 px-1 rounded-full bg-[#F5CE78] text-[#221506] text-[8px] font-num font-bold leading-tight">
              {unclaimedTasks}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => navigate('pk')}
          className="realm-glass rounded-xl py-2 px-1 flex flex-col items-center gap-1 hover:border-[#5ED9D1]/65 active:scale-95 transition-all cursor-pointer"
        >
          <Swords className="w-4 h-4 text-[#5ED9D1]" />
          <span className="text-[10px] text-[#E6E2F5] whitespace-nowrap">好友对决</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('achievements')}
          className="realm-glass rounded-xl py-2 px-1 flex flex-col items-center gap-1 hover:border-[#F5CE78]/60 active:scale-95 transition-all cursor-pointer"
        >
          <Award className="w-4 h-4 text-[#F5CE78]" />
          <span className="text-[10px] text-[#E6E2F5] whitespace-nowrap">我的成就</span>
        </button>
      </div>
    </div>
  );
};
