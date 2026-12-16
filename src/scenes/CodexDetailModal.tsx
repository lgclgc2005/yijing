import React from 'react';
import { CalendarCheck, Lock, Play } from 'lucide-react';
import { DIFFICULTY_CONFIG, RARITY_CONFIG } from '../config/gameConfig';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import { FantasyButton, ModalPanel, OrnateFrame, RarityBadge } from '../components/ui';
import { ChallengeSystem } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';

export const CodexDetailModal: React.FC = () => {
  const { codexWallpaperId, closeCodexDetail, startChallenge, navigate } = useGame();
  const wallpaper = codexWallpaperId ? WALLPAPER_MAP[codexWallpaperId] : undefined;

  if (!wallpaper) return null;

  const rarityCfg = RARITY_CONFIG[wallpaper.rarity];
  const recommendedDiff = rarityCfg.minDifficulty;

  return (
    <ModalPanel
      open={Boolean(codexWallpaperId)}
      onClose={closeCodexDetail}
      title="壁纸图鉴详情"
      goldBorder={wallpaper.rarity === 'SSR'}
    >
      <div className="space-y-3.5">
        {/* Strictly blurred locked silhouette preview (§5.3 & §10.5) */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#F5CE78]/45 shadow-lg">
          <WallpaperCanvas wallpaperId={wallpaper.wallpaperId} locked width={480} height={360} />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#101124]/40">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#FFE6A3] to-[#C6892C] flex items-center justify-center shadow-[0_0_18px_rgba(242,198,109,0.55)]">
              <Lock className="w-6 h-6 text-[#2A1704]" />
            </div>
            <span className="text-xs text-[#EFE6FF] mt-2 drop-shadow">
              解锁后可查看并保存高清原图
            </span>
          </div>
          <div className="absolute top-2.5 left-2.5">
            <RarityBadge rarity={wallpaper.rarity} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-[#FFF6DC]">{wallpaper.title}</h3>
            <span className="px-2 py-0.5 rounded-full bg-[#24395A]/85 border border-[#72C8FF]/55 text-[10px] font-semibold text-[#BBE8FF]">
              {wallpaper.category}
            </span>
          </div>
          <p className="text-xs text-[#C8C3E0]">{wallpaper.subtitle}</p>
        </div>

        <OrnateFrame variant="default" innerClassName="px-3.5 py-2.5 space-y-1">
          <div className="text-[11px] font-bold text-[#F5CE78]">✦ 解锁条件</div>
          <div className="text-xs text-white/92 leading-relaxed">
            {wallpaper.exclusiveSource === 'checkin7'
              ? wallpaper.unlockHint
              : ChallengeSystem.getUnlockRequirementText(wallpaper.wallpaperId)}
          </div>
        </OrnateFrame>

        <div className="space-y-2 pt-1 px-1">
          <FantasyButton
            size="lg"
            fullWidth
            shimmer
            onClick={() => startChallenge(wallpaper.wallpaperId, recommendedDiff)}
          >
            <Play className="w-4 h-4 fill-[#FFE8A3] text-[#FFE8A3]" />
            <span>前往挑战（{DIFFICULTY_CONFIG[recommendedDiff].label}）</span>
          </FantasyButton>
          {wallpaper.exclusiveSource === 'checkin7' && (
            <FantasyButton
              variant="gold"
              size="md"
              fullWidth
              onClick={() => {
                closeCodexDetail();
                navigate('checkin');
              }}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>前往七日签到免费领取</span>
            </FantasyButton>
          )}
        </div>
      </div>
    </ModalPanel>
  );
};
