import React from 'react';
import {
  Check,
  Coins,
  Crosshair,
  Flame,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  PlayCircle,
  Skull,
  Sparkles,
} from 'lucide-react';
import { AD_LIMITS } from '../config/gameConfig';
import {
  ArcaneHeader,
  FantasyButton,
  OrnamentDivider,
  OrnateFrame,
  WingedTitle,
} from '../components/ui';
import { useGame } from '../systems/GameStore';

export const DailyTaskScene: React.FC = () => {
  const {
    dailyTasks,
    activityChests,
    claimDailyTask,
    claimActivityChest,
    openAdModal,
    canWatchAd,
    goBack,
    navigate,
  } = useGame();

  const totalActivity = dailyTasks
    .filter((t) => t.claimed)
    .reduce((sum, t) => sum + t.activityPoints, 0);
  const maxActivity = 100;
  const pct = Math.min(100, Math.round((totalActivity / maxActivity) * 100));
  const adCoins = canWatchAd('daily_coins');

  const taskIcons = [
    <Crosshair key="0" className="w-5 h-5" />,
    <HelpCircle key="1" className="w-5 h-5" />,
    <ImageIcon key="2" className="w-5 h-5" />,
    <Skull key="3" className="w-5 h-5" />,
  ];

  return (
    <div className="flex-1 flex flex-col pb-5 anim-fade-up">
      <ArcaneHeader
        title=""
        onBack={goBack}
        rightSlot={
          <span className="text-[11px] text-[#DFD8F2] px-2 py-1 rounded-full bg-[#222342]/80 border border-white/12">
            每日刷新
          </span>
        }
      />

      <div className="px-3.5 pt-0.5 space-y-3.5">
        {/* Winged Title (Matches Mockup #15) */}
        <WingedTitle title="每日记忆任务" subtitle="完成任务，领取今日奖励" size="lg" />

        {/* Today Activity Bar (Matches Mockup #15) */}
        <OrnateFrame variant="gold" innerClassName="px-4 py-3 text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-base font-bold text-[#FFF6DC]">
            <Flame className="w-4 h-4 fill-[#F5CE78] text-[#F5CE78]" />
            <span>今日活跃度</span>
            <span className="font-num text-[#FFE8A3]">
              {totalActivity} / {maxActivity}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#121328]/90 border border-white/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#875CF2] via-[#C39BFF] to-[#FFE8A3] transition-all duration-700"
              style={{ width: `${Math.max(4, pct)}%` }}
            />
          </div>
          <div className="text-[10px] text-[#B8B4D4]">每日凌晨 04:00 重置</div>
        </OrnateFrame>

        {/* Task List (Matches Mockup #15) */}
        <div className="space-y-2.5">
          {dailyTasks.map((task, idx) => {
            const done = task.progress >= task.target;
            const ratio = Math.min(100, Math.round((task.progress / task.target) * 100));

            return (
              <div
                key={task.taskId}
                className={`rounded-2xl border px-3 py-3 flex items-center justify-between gap-2.5 ${
                  task.claimed || done
                    ? 'bg-gradient-to-r from-[#504032]/82 via-[#352C44]/88 to-[#25213A]/92 border-[#F5CE78]/70 shadow-[0_0_16px_rgba(242,198,109,0.16)]'
                    : 'bg-gradient-to-r from-[#28274A]/85 to-[#1C1D36]/92 border-[#C4B2EA]/28'
                }`}
              >
                {/* Left Ornate Circular Task Emblem */}
                <div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    task.claimed || done
                      ? 'bg-gradient-to-br from-[#FCE199]/35 to-[#9B681D]/55 border-[#F5CE78] text-[#FFF1C4] shadow-[0_0_14px_rgba(242,198,109,0.4)]'
                      : 'bg-gradient-to-br from-[#7B68B8]/40 to-[#332B5E]/65 border-[#C5B2F0]/65 text-[#EFE6FF]'
                  }`}
                >
                  {taskIcons[idx % taskIcons.length]}
                </div>

                {/* Middle Info & Progress */}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-xs text-white truncate">{task.title}</span>
                    <span className="font-num text-[11px] text-[#FFE8A3] shrink-0">
                      {task.progress} / {task.target}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#121328]/90 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        done ? 'realm-progress-gold' : 'realm-progress-fill'
                      }`}
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[10px]">
                    <span className="inline-flex items-center gap-0.5 text-[#E0D4FF]">
                      <Sparkles className="w-3 h-3 text-[#B592FF]" />+{task.expReward} EXP
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[#FFE8A3]">
                      <Coins className="w-3 h-3 text-[#F5CE78]" />+{task.coinReward}金币
                    </span>
                    {task.badgeReward && <span className="text-[#7CE5DF]">{task.badgeReward}</span>}
                  </div>
                </div>

                {/* Right Action Button */}
                <div className="shrink-0">
                  {task.claimed ? (
                    <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl bg-[#27273C]/80 border border-white/15 text-[11px] text-[#B8B4D4]">
                      已领取
                    </span>
                  ) : done ? (
                    <FantasyButton
                      size="sm"
                      variant="gold"
                      className="!min-h-[32px] !px-2.5 !text-[11px]"
                      onClick={() => claimDailyTask(task.taskId)}
                    >
                      领取奖励
                    </FantasyButton>
                  ) : (
                    <FantasyButton
                      size="sm"
                      variant="purple"
                      className="!min-h-[32px] !px-2.5 !text-[11px]"
                      onClick={() => navigate('levels')}
                    >
                      前往挑战
                    </FantasyButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Activity Milestone Chests Panel (Matches Mockup #15) */}
        <OrnateFrame variant="gold" innerClassName="px-3.5 py-3 space-y-3">
          <OrnamentDivider label="活跃度进度奖励" className="!text-xs" />

          <div className="grid grid-cols-3 gap-2 items-end text-center">
            {activityChests.map((chest, idx) => {
              const ready = totalActivity >= chest.threshold && !chest.claimed;
              return (
                <button
                  key={chest.chestId}
                  type="button"
                  disabled={!ready}
                  onClick={() => claimActivityChest(chest.chestId)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    ready ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                  }`}
                >
                  <div className="h-12 flex items-center justify-center">
                    {idx === 0 ? (
                      <Coins className="w-9 h-9 text-[#F5CE78] drop-shadow-[0_0_12px_rgba(242,198,109,0.5)]" />
                    ) : idx === 1 ? (
                      <Sparkles className="w-9 h-9 text-[#C49BFF] drop-shadow-[0_0_12px_rgba(155,123,255,0.65)]" />
                    ) : (
                      <img
                        src="/assets/game/icon_chest.jpg"
                        alt="收藏宝箱"
                        className="w-12 h-11 object-contain mix-blend-screen"
                        style={{
                          maskImage: 'radial-gradient(circle, black 54%, transparent 95%)',
                          WebkitMaskImage: 'radial-gradient(circle, black 54%, transparent 95%)',
                        }}
                      />
                    )}
                  </div>

                  {/* Rail node */}
                  <span
                    className={`w-3.5 h-3.5 rounded-full border-2 ${
                      chest.claimed
                        ? 'bg-[#FFE59E] border-[#FFF7D6]'
                        : ready
                        ? 'bg-[#B592FF] border-[#FFE59E] shadow-[0_0_10px_#F5CE78]'
                        : 'bg-[#262845] border-[#666988]'
                    }`}
                  />

                  <div className="text-[11px] font-bold">
                    {chest.claimed ? (
                      <span className="text-[#65D9A1] inline-flex items-center gap-0.5">
                        <Check className="w-3 h-3" />
                        已领取
                      </span>
                    ) : ready ? (
                      <span className="text-[#FFE8A3]">可领取</span>
                    ) : (
                      <span className="text-[#B8B4D4] inline-flex items-center gap-0.5">
                        <Lock className="w-2.5 h-2.5" />
                        {chest.label}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </OrnateFrame>

        {/* Optional Rewarded Video Coin Supply */}
        <div className="realm-glass rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#FFE8A3] inline-flex items-center gap-1">
              <PlayCircle className="w-3.5 h-3.5 text-[#F5CE78]" />
              看视频领 +{AD_LIMITS.dailyCoinsReward} 金币
            </div>
            <div className="text-[10px] text-[#B8B4D4]">
              今日剩余 {adCoins.remainingScene} 次（不影响竞技积分）
            </div>
          </div>
          <FantasyButton
            size="sm"
            variant="gold"
            disabled={!adCoins.allowed}
            className="!min-h-[30px] !px-3 !text-[11px]"
            onClick={() => openAdModal('daily_coins')}
          >
            {adCoins.allowed ? '去领取' : '已满'}
          </FantasyButton>
        </div>

        <div className="text-center text-[10px] text-[#8E8CAE]">
          忆境 MEMORY REALM · 每日记忆任务
        </div>
      </div>
    </div>
  );
};
