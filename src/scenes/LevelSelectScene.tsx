import React, { useState } from 'react';
import { Check, Grid, Lock, Map, Play, Settings, Sparkles, Star } from 'lucide-react';
import { DIFFICULTY_CONFIG, RARITY_CONFIG } from '../config/gameConfig';
import { WALLPAPER_MAP, WALLPAPERS } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import {
  FantasyButton,
  OrnamentDivider,
  OrnateFrame,
  RarityBadge,
} from '../components/ui';
import { useGame } from '../systems/GameStore';
import { Difficulty } from '../types/game';

const DIFFICULTIES: Difficulty[] = ['easy', 'normal', 'hard', 'expert'];

const ISLAND_ASSETS: Record<string, string> = {
  wp_01: '/assets/game/island_01.jpg',
  wp_02: '/assets/game/island_02.jpg',
  wp_03: '/assets/game/island_03.jpg',
  wp_04: '/assets/game/island_04.jpg',
  wp_05: '/assets/game/island_05.jpg',
  wp_06: '/assets/game/island_06.jpg',
};

// Exact layout coordinates mirroring Mockup #9's 6 floating islands
const MAP_LAYOUT: Array<{
  id: string;
  islandX: number;
  islandY: number;
  badgeSide: 'left' | 'right';
}> = [
  { id: 'wp_06', islandX: 54, islandY: 12, badgeSide: 'right' },
  { id: 'wp_05', islandX: 35, islandY: 29, badgeSide: 'left' },
  { id: 'wp_04', islandX: 60, islandY: 42, badgeSide: 'right' },
  { id: 'wp_03', islandX: 38, islandY: 57, badgeSide: 'left' },
  { id: 'wp_02', islandX: 64, islandY: 72, badgeSide: 'right' },
  { id: 'wp_01', islandX: 43, islandY: 86, badgeSide: 'left' },
];

const DIFF_BUTTON_STYLE: Record<Difficulty, string> = {
  easy: 'from-[#3D8F5E] to-[#235D3C] border-[#75D49B]/60',
  normal: 'from-[#2D779C] to-[#1A4B69] border-[#78C7ED]/60',
  hard: 'from-[#7A52E8] to-[#4A2B9C] border-[#F5CE78]/85',
  expert: 'from-[#8F354C] to-[#561C2C] border-[#F0889B]/60',
};

export const LevelSelectScene: React.FC = () => {
  const {
    collection,
    selectedStageId,
    setSelectedStageId,
    selectedDifficulty,
    setSelectedDifficulty,
    startChallenge,
    goBack,
    navigate,
  } = useGame();

  const [viewMode, setViewMode] = useState<'map' | 'all'>('map');
  const allChallengeWallpapers = WALLPAPERS.filter((w) => !w.exclusiveSource);
  const selectedWp = WALLPAPER_MAP[selectedStageId] ?? WALLPAPERS[0];
  const selectedCol = collection[selectedWp.wallpaperId];
  const diffCfg = DIFFICULTY_CONFIG[selectedDifficulty];
  const rarityCfg = RARITY_CONFIG[selectedWp.rarity];

  const unlockedCount = Object.keys(collection).length;
  const meetsRarityDiff =
    DIFFICULTY_CONFIG[selectedDifficulty].order >=
    DIFFICULTY_CONFIG[rarityCfg.minDifficulty].order;

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen pb-4 anim-fade-up">
      {/* Top Bar (Matches Mockup #9) */}
      <div className="px-3.5 pt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={goBack}
          aria-label="返回"
          className="w-9 h-9 rounded-full bg-[#232146]/80 border border-[#C7B3F2]/35 flex items-center justify-center text-[#F6D98F] hover:border-[#F6D98F] active:scale-90 transition-all cursor-pointer"
        >
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
            <path d="M13 3.5 L6.5 10 L13 16.5 L10.6 10 Z" fill="currentColor" />
          </svg>
        </button>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1C1D38]/85 border border-[#F5CE78]/45 text-xs font-num text-[#FFE8A3]">
            <Star className="w-3.5 h-3.5 fill-[#F5CE78] text-[#F5CE78]" />
            {unlockedCount} / {WALLPAPERS.length}
          </span>
          <button
            type="button"
            onClick={() => setViewMode((v) => (v === 'map' ? 'all' : 'map'))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#26244A]/90 border border-[#B89EFF]/45 text-[11px] text-[#E6DCFF] hover:border-[#F5CE78] cursor-pointer"
          >
            {viewMode === 'map' ? (
              <>
                <Grid className="w-3 h-3 text-[#F5CE78]" />
                全部20关
              </>
            ) : (
              <>
                <Map className="w-3 h-3 text-[#F5CE78]" />
                秘境地图
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="设置"
            className="w-8 h-8 rounded-full bg-[#232146]/80 border border-[#C7B3F2]/35 flex items-center justify-center text-[#D8D0EC] cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Ornate Golden Title */}
      <div className="text-center px-4 pt-1 pb-1">
        <div className="inline-flex items-center justify-center gap-2">
          <span className="text-[#F5CE78] text-xs">✧✦</span>
          <h1 className="font-display text-[26px] font-bold tracking-[0.08em] realm-gold-text leading-tight">
            探索记忆世界
          </h1>
          <span className="text-[#F5CE78] text-xs">✦✧</span>
        </div>
        <p className="text-xs text-[#DFD8F2] mt-0.5">选择一场属于你的记忆冒险</p>
      </div>

      {/* Center: Floating Island World Map (Mockup #9) OR All 20 Stage Grid */}
      <div className="flex-1 px-3 py-1.5 flex flex-col justify-center">
        {viewMode === 'map' ? (
          <div className="relative w-full h-[438px] rounded-3xl overflow-hidden border border-[#C6B3EF]/25 bg-gradient-to-b from-[#151836] via-[#272252] to-[#3B3058]/85 shadow-inner">
            {/* Soft starry cloud sea atmosphere */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 90% 30% at 50% 96%, rgba(226, 186, 212, 0.36) 0%, transparent 70%), radial-gradient(circle at 22% 24%, rgba(124, 96, 224, 0.22) 0%, transparent 45%), radial-gradient(circle at 80% 60%, rgba(162, 128, 232, 0.18) 0%, transparent 48%)',
              }}
            />

            {/* Dotted Golden Winding Adventure Path */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
              aria-hidden="true"
            >
              <path
                d="M 43 86 Q 62 82 64 72 T 38 57 T 60 42 T 35 29 T 54 12"
                fill="none"
                stroke="#FFE8A6"
                strokeWidth="0.7"
                strokeDasharray="1.8 1.8"
              />
            </svg>

            {/* 6 Painterly Floating Islands + Ornate Shield Cards */}
            {MAP_LAYOUT.map((node, idx) => {
              const wp = WALLPAPER_MAP[node.id];
              if (!wp) return null;
              const isSelected = wp.wallpaperId === selectedWp.wallpaperId;
              const isUnlocked = Boolean(collection[wp.wallpaperId]);
              const islandSrc = ISLAND_ASSETS[wp.wallpaperId];

              return (
                <button
                  key={wp.wallpaperId}
                  type="button"
                  onClick={() => setSelectedStageId(wp.wallpaperId)}
                  style={{
                    left: `${node.islandX}%`,
                    top: `${node.islandY}%`,
                    animationDelay: `${idx * 220}ms`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center cursor-pointer transition-transform duration-200 ${
                    node.badgeSide === 'left' ? 'flex-row-reverse' : 'flex-row'
                  } ${isSelected ? 'z-30 scale-[1.06]' : 'z-10 hover:scale-[1.03]'}`}
                >
                  {/* Floating Painterly Island Medallion */}
                  <div
                    className={`relative w-[92px] h-[92px] rounded-full overflow-hidden shrink-0 transition-all anim-float ${
                      isSelected
                        ? 'ring-2 ring-[#FFE499] shadow-[0_0_28px_rgba(245,206,120,0.75)]'
                        : 'opacity-92'
                    }`}
                  >
                    <img
                      src={islandSrc}
                      alt={wp.title}
                      draggable={false}
                      className="w-full h-full object-cover select-none scale-110"
                      style={{
                        maskImage: 'radial-gradient(circle, black 56%, transparent 98%)',
                        WebkitMaskImage: 'radial-gradient(circle, black 56%, transparent 98%)',
                      }}
                    />
                  </div>

                  {/* Ornate Shield Label Card */}
                  <div
                    className={`relative -mx-2 w-[86px] rounded-xl px-2 py-1.5 text-center border backdrop-blur-md transition-all shadow-lg ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#453963]/96 to-[#211E3A]/98 border-[#F5CE78] shadow-[0_0_18px_rgba(242,198,109,0.45)]'
                        : isUnlocked
                        ? 'bg-gradient-to-b from-[#332E54]/92 to-[#1D1E36]/95 border-[#D4C0FF]/55'
                        : 'bg-gradient-to-b from-[#2A2C46]/88 to-[#191B30]/94 border-white/20'
                    }`}
                  >
                    {isUnlocked ? (
                      <div className="flex items-center justify-center gap-0.5 -mt-3 mb-0.5">
                        {[0, 1, 2].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${
                              s < 2 || (collection[wp.wallpaperId]?.bestCorrect ?? 0) >= 5
                                ? 'fill-[#F5CE78] text-[#F5CE78]'
                                : 'fill-[#565872] text-[#7D809E]'
                            }`}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="flex justify-center mb-0.5">
                        <Lock className="w-3.5 h-3.5 text-[#C7C3DE]" />
                      </div>
                    )}
                    <div className="text-[11px] font-bold text-white leading-tight truncate">
                      {wp.title}
                    </div>
                    <div
                      className={`text-[9px] mt-0.5 ${
                        isUnlocked ? 'text-[#FFE59C]' : 'text-[#A9A6C4]'
                      }`}
                    >
                      {isUnlocked ? '已解锁' : `未解锁 · ${wp.rarity}`}
                    </div>
                    <div className="text-[9px] font-num text-[#9895B8]">
                      关卡 {String(wp.stageNumber).padStart(2, '0')}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 max-h-[438px] overflow-y-auto pr-1">
            {allChallengeWallpapers.map((wp) => {
              const isSelected = wp.wallpaperId === selectedWp.wallpaperId;
              const col = collection[wp.wallpaperId];
              return (
                <button
                  key={wp.wallpaperId}
                  type="button"
                  onClick={() => setSelectedStageId(wp.wallpaperId)}
                  className={`relative p-2 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#312858]/95 border-[#F5CE78] shadow-[0_0_18px_rgba(242,198,109,0.3)]'
                      : 'bg-[#1D1F38]/85 border-white/12 hover:border-[#B69BFF]/60'
                  }`}
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-1.5">
                    <WallpaperCanvas
                      wallpaperId={wp.wallpaperId}
                      locked={!col}
                      width={240}
                      height={150}
                    />
                    {!col && (
                      <div className="absolute inset-0 bg-[#101122]/45 flex items-center justify-center">
                        <Lock className="w-4 h-4 text-[#F5CE78]" />
                      </div>
                    )}
                    <div className="absolute top-1 left-1">
                      <RarityBadge rarity={wp.rarity} showLabel={false} className="!text-[9px] !px-1.5" />
                    </div>
                  </div>
                  <div className="text-xs font-bold text-white truncate">
                    {String(wp.stageNumber).padStart(2, '0')}. {wp.title}
                  </div>
                  <div className="text-[10px] text-[#B8B4D4] mt-0.5 flex items-center justify-between">
                    <span>{wp.category}</span>
                    <span>{col ? `最佳 ${col.bestCorrect}/5` : '未解锁'}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Ornate Difficulty Panel (Matches Mockup #9) */}
      <div className="px-3.5 pt-1">
        <OrnateFrame variant="gold" innerClassName="px-3.5 py-3 space-y-2.5">
          <OrnamentDivider label={`难度选择 · ${selectedWp.title}`} className="!text-xs" />

          {/* 4 Colored Beveled Difficulty Buttons */}
          <div className="grid grid-cols-4 gap-2">
            {DIFFICULTIES.map((d) => {
              const cfg = DIFFICULTY_CONFIG[d];
              const active = selectedDifficulty === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDifficulty(d)}
                  className={`relative h-10 rounded-xl border text-xs font-bold transition-all cursor-pointer bg-gradient-to-b ${
                    DIFF_BUTTON_STYLE[d]
                  } ${
                    active
                      ? 'ring-2 ring-[#F7D788] text-white scale-[1.04] shadow-[0_0_16px_rgba(245,206,120,0.45)]'
                      : 'text-white/85 opacity-80 hover:opacity-100'
                  }`}
                >
                  {cfg.shortLabel}
                  {active && (
                    <Sparkles className="w-3 h-3 text-[#FFF2BF] absolute -top-1 -right-1 drop-shadow" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-center space-y-0.5">
            <div className="text-xs font-bold text-[#F8DF9D]">
              当前选中：{diffCfg.label}（积分 ×{diffCfg.scoreMultiplier}）
            </div>
            <div className="text-[11px] text-[#7CE5DF]">
              观察 {diffCfg.observeSeconds} 秒 · 5 道题 · 答对 {rarityCfg.requiredCorrect} 题即可解锁
            </div>
            {!selectedCol && !meetsRarityDiff ? (
              <div className="text-[10px] text-[#FF9AA6]">
                提示：解锁 {selectedWp.rarity} 壁纸需选择「
                {DIFFICULTY_CONFIG[rarityCfg.minDifficulty].shortLabel}」及以上难度
              </div>
            ) : !selectedCol ? (
              <div className="inline-flex items-center gap-1 text-[10px] text-[#65D9A1]">
                <Check className="w-3 h-3" />
                当前难度满足 {selectedWp.rarity} 壁纸解锁条件
              </div>
            ) : null}
          </div>

          <div className="px-4 pt-0.5">
            <FantasyButton
              size="md"
              fullWidth
              shimmer
              onClick={() => startChallenge(selectedWp.wallpaperId, selectedDifficulty)}
            >
              <Play className="w-4 h-4 fill-[#FFE8A3] text-[#FFE8A3]" />
              <span className="text-[15px] tracking-widest">进入挑战</span>
            </FantasyButton>
          </div>
        </OrnateFrame>
      </div>
    </div>
  );
};
