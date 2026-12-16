import React, { useEffect, useState } from 'react';
import { ArrowUpDown, Images } from 'lucide-react';
import { WALLPAPERS } from '../data/wallpapers';
import { ArcaneHeader, OrnateFrame, WallpaperCard } from '../components/ui';
import { useGame } from '../systems/GameStore';
import { Rarity } from '../types/game';

type FilterTab = 'ALL' | Rarity;

const TABS: Array<{ id: FilterTab; label: string; activeCls: string }> = [
  {
    id: 'ALL',
    label: '全部',
    activeCls: 'from-[#8E68F7] to-[#633EC8] border-[#F5CE78] text-white shadow-[0_0_14px_rgba(155,123,255,0.55)]',
  },
  {
    id: 'N',
    label: '普通 N',
    activeCls: 'from-[#5B5E78] to-[#3B3D54] border-[#C9CCDE] text-white',
  },
  {
    id: 'R',
    label: '稀有 R',
    activeCls: 'from-[#2E75B8] to-[#1D4E80] border-[#82CCFF] text-white',
  },
  {
    id: 'SR',
    label: '史诗 SR',
    activeCls: 'from-[#8855F0] to-[#562CA8] border-[#DFC2FF] text-white',
  },
  {
    id: 'SSR',
    label: '传说 SSR',
    activeCls: 'from-[#C88E32] to-[#8C5B18] border-[#FFE8A3] text-[#FFF8DE]',
  },
];

export const CollectionScene: React.FC = () => {
  const {
    collection,
    goBack,
    openWallpaperPreview,
    openCodexDetail,
    toggleFavorite,
    markCollectionSeen,
  } = useGame();

  const [filter, setFilter] = useState<FilterTab>('ALL');
  const [sortByUnlocked, setSortByUnlocked] = useState(true);

  useEffect(() => {
    return () => {
      markCollectionSeen();
    };
  }, [markCollectionSeen]);

  const unlockedCount = Object.keys(collection).length;
  const ssrUnlockedCount = WALLPAPERS.filter(
    (w) => w.rarity === 'SSR' && Boolean(collection[w.wallpaperId])
  ).length;
  const completionPct = Math.round((unlockedCount / WALLPAPERS.length) * 100);

  const visibleWallpapers = WALLPAPERS.filter((w) =>
    filter === 'ALL' ? true : w.rarity === filter
  ).sort((a, b) => {
    if (!sortByUnlocked) return a.stageNumber - b.stageNumber;
    const ua = collection[a.wallpaperId];
    const ub = collection[b.wallpaperId];
    if (ua && !ub) return -1;
    if (!ua && ub) return 1;
    if (ua && ub) return ub.unlockedAt.localeCompare(ua.unlockedAt);
    return a.stageNumber - b.stageNumber;
  });

  // Ring math for completion circular gauge
  const ringR = 14;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - completionPct / 100);

  return (
    <div className="flex-1 flex flex-col pb-4 anim-fade-up">
      {/* Header matching Mockup #10 */}
      <ArcaneHeader
        title="我的收藏馆"
        subtitle="收藏每一次记忆的美好"
        onBack={goBack}
        rightSlot={
          <button
            type="button"
            onClick={() => setSortByUnlocked((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2B253A]/90 border border-[#F5CE78]/50 text-[11px] font-medium text-[#F7DC98] cursor-pointer hover:border-[#F5CE78]"
          >
            <span>{sortByUnlocked ? '最新解锁' : '关卡顺序'}</span>
            <ArrowUpDown className="w-3 h-3" />
          </button>
        }
      />

      <div className="px-3.5 pt-3 space-y-3.5">
        {/* Ornate 3-Metric Summary Bar (Matches Mockup #10) */}
        <OrnateFrame variant="gold" innerClassName="px-3 py-3 grid grid-cols-3 divide-x divide-white/10 items-center">
          <div className="flex items-center justify-center gap-2 pr-1">
            <Images className="w-5 h-5 text-[#D8C6FF] shrink-0" />
            <div>
              <div className="text-[10px] text-[#BDB9D6] leading-none">已收藏</div>
              <div className="font-num text-sm font-bold text-white mt-1 leading-none">
                {unlockedCount}
                <span className="text-[10px] text-[#9E9ABC] font-normal"> / {WALLPAPERS.length}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 px-1">
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FFF2BF] via-[#F2C66D] to-[#A66D1B] border border-[#FFF7D6] flex items-center justify-center font-latin text-[9px] font-extrabold text-[#2E1904] shrink-0 shadow-[0_0_12px_rgba(242,198,109,0.5)]">
              SSR
            </span>
            <div>
              <div className="text-[10px] text-[#BDB9D6] leading-none">传说收藏</div>
              <div className="font-num text-sm font-bold text-[#FFE8A3] mt-1 leading-none">
                {ssrUnlockedCount} 张
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 pl-1">
            <svg width="34" height="34" className="-rotate-90 shrink-0" aria-hidden="true">
              <circle cx="17" cy="17" r={ringR} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3.2" />
              <circle
                cx="17"
                cy="17"
                r={ringR}
                fill="none"
                stroke="#7BE3DC"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray={ringC}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <div>
              <div className="text-[10px] text-[#BDB9D6] leading-none">收藏完成度</div>
              <div className="font-num text-sm font-bold text-white mt-1 leading-none">
                {completionPct}%
              </div>
            </div>
          </div>
        </OrnateFrame>

        {/* 5 Rarity Tabs (Matches Mockup #10) */}
        <div className="grid grid-cols-5 gap-1.5">
          {TABS.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`py-2 px-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer whitespace-nowrap bg-gradient-to-b ${
                  active
                    ? t.activeCls
                    : 'from-[#282946]/90 to-[#1C1D35]/95 border-[#C4B2EA]/25 text-[#CEC9E6] hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Wallpaper Gallery Grid */}
        <div className="grid grid-cols-2 gap-3">
          {visibleWallpapers.map((wp) => {
            const rec = collection[wp.wallpaperId];
            return (
              <WallpaperCard
                key={wp.wallpaperId}
                wallpaper={wp}
                record={rec}
                onClick={() =>
                  rec ? openWallpaperPreview(wp.wallpaperId) : openCodexDetail(wp.wallpaperId)
                }
                onToggleFavorite={rec ? () => toggleFavorite(wp.wallpaperId) : undefined}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
