import React from 'react';
import { Award, Coins } from 'lucide-react';
import { ACHIEVEMENT_DEFINITIONS } from '../config/gameConfig';
import {
  AchievementBadge,
  ArcaneHeader,
  FantasyButton,
  OrnamentDivider,
  OrnateFrame,
  WingedTitle,
} from '../components/ui';
import { useGame } from '../systems/GameStore';

const CATEGORIES: Array<{ id: 'memory' | 'collection' | 'persistence'; label: string }> = [
  { id: 'memory', label: '记忆挑战' },
  { id: 'collection', label: '收藏大师' },
  { id: 'persistence', label: '坚持探索' },
];

export const AchievementScene: React.FC = () => {
  const { achievements, claimAchievement, goBack } = useGame();

  const totalCount = ACHIEVEMENT_DEFINITIONS.length;
  const unlockedCount = Object.values(achievements).filter((a) => Boolean(a.unlockedAt)).length;
  const claimedCount = Object.values(achievements).filter((a) => a.claimed).length;
  const totalRewardEarned = ACHIEVEMENT_DEFINITIONS.reduce((acc, d) => {
    const rec = achievements[d.achievementId];
    return acc + (rec?.claimed ? d.coinReward : 0);
  }, 0);
  const pct = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="flex-1 flex flex-col pb-5 anim-fade-up">
      <ArcaneHeader title="我的成就" onBack={goBack} />

      <div className="px-3.5 pt-1 space-y-4">
        {/* Winged Title (Matches Mockup #14) */}
        <WingedTitle title="我的成就" subtitle="每一次挑战，都值得被铭记。" size="lg" />

        {/* Summary Bar (Matches Mockup #14) */}
        <OrnateFrame variant="gold" innerClassName="px-3.5 py-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFF1BE] via-[#F2C66D] to-[#9B681C] border border-[#FFF7D6] flex items-center justify-center shadow">
                <Award className="w-5 h-5 text-[#2E1904]" />
              </span>
              <div>
                <div className="text-sm font-bold text-white">
                  已完成成就{' '}
                  <span className="font-num text-[#FFE8A3]">
                    {unlockedCount} / {totalCount}
                  </span>
                </div>
                <div className="w-40 h-2 rounded-full bg-[#121328] border border-white/12 overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#8D65F5] via-[#F5CE78] to-[#FFF2C2]"
                    style={{ width: `${Math.max(5, pct)}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-num text-sm font-bold text-[#FFE8A3] inline-flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-[#F5CE78]" />
                {totalRewardEarned}
              </div>
              <div className="text-[11px] font-num text-[#C8C3E0]">{pct}%</div>
            </div>
          </div>
        </OrnateFrame>

        {/* Categorized Achievement List (Matches Mockup #14) */}
        {CATEGORIES.map((cat) => {
          const defs = ACHIEVEMENT_DEFINITIONS.filter((d) => d.category === cat.id);
          return (
            <section key={cat.id} className="space-y-2.5">
              <OrnamentDivider label={cat.label} />
              <div className="space-y-2.5">
                {defs.map((def) => {
                  const rec = achievements[def.achievementId] ?? {
                    achievementId: def.achievementId,
                    progress: 0,
                    unlockedAt: null,
                    claimed: false,
                  };
                  const unlocked = Boolean(rec.unlockedAt);
                  const ratio = Math.min(100, Math.round((rec.progress / def.target) * 100));

                  return (
                    <div
                      key={def.achievementId}
                      className={`relative rounded-2xl border px-3 py-3 flex items-center justify-between gap-2.5 overflow-hidden ${
                        unlocked
                          ? 'bg-gradient-to-r from-[#4E3D36]/82 via-[#322A44]/88 to-[#24213A]/92 border-[#F5CE78]/70 shadow-[0_0_18px_rgba(242,198,109,0.16)]'
                          : 'bg-gradient-to-r from-[#272748]/82 to-[#1B1D36]/90 border-[#C4B2EA]/24'
                      }`}
                    >
                      {/* Top-right "已达成" golden corner tab */}
                      {unlocked && rec.claimed && (
                        <span className="absolute top-0 right-0 px-2.5 py-0.5 rounded-bl-lg bg-gradient-to-r from-[#E5B04D] to-[#F7D788] text-[9px] font-bold text-[#261604]">
                          已达成
                        </span>
                      )}

                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <AchievementBadge
                          icon={def.icon}
                          unlocked={unlocked}
                          claimed={rec.claimed}
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="font-bold text-sm text-[#FFF6DC] truncate">
                            {def.name}
                          </div>
                          <p className="text-[11px] text-[#C4C0DB] truncate">{def.description}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 rounded-full bg-[#121328]/90 border border-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  unlocked ? 'realm-progress-gold' : 'realm-progress-fill'
                                }`}
                                style={{ width: `${ratio}%` }}
                              />
                            </div>
                            <span className="font-num text-[10px] text-[#DFD8F2] shrink-0">
                              {rec.progress} / {def.target}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 pl-1 pt-2">
                        {unlocked && !rec.claimed ? (
                          <FantasyButton
                            size="sm"
                            variant="gold"
                            className="!min-h-[30px] !px-2.5 !text-[11px]"
                            onClick={() => claimAchievement(def.achievementId)}
                          >
                            +{def.coinReward}
                          </FantasyButton>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-num text-xs font-bold text-[#FFE8A3]">
                            <Coins className="w-3.5 h-3.5 text-[#F5CE78]" />+{def.coinReward}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        <div className="text-center text-[11px] text-[#C4C0DB] pt-1">
          已领取 {claimedCount} / {unlockedCount} 个成就奖励
        </div>
        <div className="text-center text-[10px] text-[#8E8CAE]">
          忆境 MEMORY REALM · 荣誉成就系统
        </div>
      </div>
    </div>
  );
};
