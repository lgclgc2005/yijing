import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { AD_LIMITS } from '../config/gameConfig';
import {
  FantasyButton,
  GradientButton,
  ModalPanel,
  OrnateFrame,
  WingedTitle,
} from '../components/ui';
import { useGame } from '../systems/GameStore';
import { AdSceneType, AdState } from '../types/game';

const SCENE_META: Record<
  AdSceneType,
  { title: string; badge: string; headline: string; tag: string; desc: string }
> = {
  double_exp: {
    title: '双倍经验奖励',
    badge: 'EXP × 2',
    headline: '本次挑战经验奖励翻倍，不影响竞技积分。',
    tag: '+100% EXP',
    desc: '观看完整激励视频即可获得双倍经验，仅用于等级成长，完全隔离于排行榜积分。',
  },
  fail_retry: {
    title: '额外挑战机会',
    badge: 'RETRY +1',
    headline: '重新进入该关卡观察阶段，不影响公平竞技。',
    tag: '+1 次机会',
    desc: '完整观看视频后重新开始观察记忆，不直接重做错题。',
  },
  daily_coins: {
    title: '额外金币补给',
    badge: `+${AD_LIMITS.dailyCoinsReward} 金币`,
    headline: '领取每日额外金币补给，不影响竞技积分。',
    tag: `+${AD_LIMITS.dailyCoinsReward} 金币`,
    desc: '金币用于成长收藏体系，完全独立于竞技排名积分。',
  },
  extra_theme: {
    title: '额外主题挑战',
    badge: 'THEME +1',
    headline: '开启一次未解锁精选秘境挑战。',
    tag: '+1 秘境',
    desc: '完整观看视频即可立即挑战一张尚未解锁的新秘境壁纸。',
  },
};

export const RewardedAdModal: React.FC = () => {
  const { adModalScene, closeAdModal, canWatchAd, grantAdReward, showToast } = useGame();
  const [adState, setAdState] = useState<AdState>('idle');
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (!adModalScene) {
      setAdState('idle');
      setSecondsLeft(5);
      return;
    }
    setAdState('loading');
    const t = window.setTimeout(() => {
      setAdState('ready');
    }, 320);
    return () => window.clearTimeout(t);
  }, [adModalScene]);

  useEffect(() => {
    if (adState !== 'playing') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(timer);
          setAdState('completed');
          window.setTimeout(() => setAdState('reward_pending'), 250);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [adState]);

  if (!adModalScene) return null;

  const meta = SCENE_META[adModalScene.scene];
  const quota = canWatchAd(adModalScene.scene);

  const handleStartPlayback = () => {
    if (!quota.allowed) {
      setAdState('failed');
      return;
    }
    setSecondsLeft(5);
    setAdState('playing');
  };

  const handleCloseEarly = () => {
    setAdState('closed_early');
    showToast('视频未完整播放，未发放激励奖励（不扣除已有权益）', 'info');
  };

  const handleClaimReward = () => {
    setAdState('reward_granted');
    grantAdReward(adModalScene.scene);
  };

  // Matches Mockup #18 ("额外奖励 · EXP x 2 · 紫金宝箱")
  return (
    <ModalPanel
      open={Boolean(adModalScene)}
      onClose={adState === 'playing' ? undefined : closeAdModal}
      goldBorder
    >
      <div className="text-center space-y-3.5">
        <div className="flex items-center justify-between text-[10px] text-[#C8C3E0]">
          <span className="px-2 py-0.5 rounded-full bg-[#2B254A] border border-[#F5CE78]/40 text-[#FFE8A3]">
            ✦ 每日奖励次数有限
          </span>
          <span>今日剩余：{quota.remainingScene} 次</span>
        </div>

        <WingedTitle title="额外奖励" subtitle="观看完整视频，获得更多成长资源" size="md" />

        {/* Radiant Metallic EXP x 2 + Real 3D Purple-Gold Chest on Arcane Pedestal */}
        <div className="space-y-1">
          <div className="font-latin text-[38px] font-black realm-gold-text leading-none tracking-wide">
            {meta.badge}
          </div>
          <div className="relative mx-auto w-[230px] h-[156px] flex items-center justify-center">
            <img
              src="/assets/game/icon_chest.jpg"
              alt="紫金宝箱"
              draggable={false}
              className="w-full h-full object-contain mix-blend-screen select-none anim-float"
              style={{
                maskImage: 'radial-gradient(ellipse 72% 72% at 50% 50%, black 55%, transparent 96%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 72% 72% at 50% 50%, black 55%, transparent 96%)',
              }}
            />
          </div>
          <div className="-mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2A2648]/95 border border-[#C6B3EF]/55 text-xs font-bold text-[#FFF4DC] shadow">
            <Sparkles className="w-3.5 h-3.5 text-[#C59EFF]" />
            <span>{meta.title}</span>
          </div>
        </div>

        {/* Ad State Machine */}
        {adState === 'loading' && (
          <div className="py-3 flex items-center justify-center gap-2 text-xs text-[#DFD1FF]">
            <Loader2 className="w-4 h-4 animate-spin" />
            正在准备激励视频资源…
          </div>
        )}

        {adState === 'playing' && (
          <OrnateFrame variant="purple" innerClassName="p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#7BE3DC] inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                模拟激励视频播放中
              </span>
              <span className="font-num text-[#FFE8A3] font-bold">剩余 {secondsLeft} 秒</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#121328] overflow-hidden">
              <div
                className="h-full realm-progress-gold transition-all duration-1000"
                style={{ width: `${((5 - secondsLeft) / 5) * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-[#C8C3E0]">
              《忆境 MEMORY REALM》—— 每一张壁纸都是一次记忆冒险
            </p>
            <button
              type="button"
              onClick={handleCloseEarly}
              className="inline-flex items-center gap-1 text-[11px] text-[#B8B4D4] hover:text-white underline cursor-pointer"
            >
              <X className="w-3 h-3" />
              提前退出（不发放奖励）
            </button>
          </OrnateFrame>
        )}

        {(adState === 'completed' || adState === 'reward_pending') && (
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#65D9A1]">
              <CheckCircle2 className="w-4 h-4" />
              视频已完整播放，奖励校验通过！
            </div>
            <FantasyButton size="lg" variant="gold" fullWidth onClick={handleClaimReward}>
              立即领取 {meta.title}
            </FantasyButton>
          </div>
        )}

        {adState === 'closed_early' && (
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#F07883]">
              <AlertCircle className="w-4 h-4" />
              视频未播放完毕，未获得奖励
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <GradientButton size="sm" variant="secondary" onClick={closeAdModal}>
                暂时不要
              </GradientButton>
              <GradientButton size="sm" variant="primary" onClick={handleStartPlayback}>
                重新观看
              </GradientButton>
            </div>
          </div>
        )}

        {adState === 'failed' && (
          <div className="space-y-3">
            <div className="text-xs text-[#F07883]">今日该场景激励次数已达上限或广告暂不可用</div>
            <GradientButton size="sm" fullWidth variant="secondary" onClick={closeAdModal}>
              返回游戏
            </GradientButton>
          </div>
        )}

        {adState === 'ready' && (
          <>
            <OrnateFrame variant="default" innerClassName="px-3.5 py-2.5 text-left space-y-1">
              <div className="text-xs font-bold text-[#FFF6DC]">{meta.headline}</div>
              <div className="flex items-center justify-between gap-2 text-[10px] text-[#C8C3E0]">
                <span className="truncate">{meta.desc}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#3A2F4A] border border-[#F5CE78]/50 text-[#FFE8A3] font-num shrink-0">
                  {meta.tag}
                </span>
              </div>
            </OrnateFrame>

            <div className="space-y-2 px-2">
              <FantasyButton
                size="lg"
                fullWidth
                shimmer
                disabled={!quota.allowed}
                onClick={handleStartPlayback}
              >
                <PlayCircle className="w-4 h-4 text-[#FFE8A3]" />
                <span>观看视频领取</span>
              </FantasyButton>
              <div className="flex justify-center">
                <FantasyButton
                  size="sm"
                  variant="slate"
                  className="min-w-[140px]"
                  onClick={closeAdModal}
                >
                  暂时不要
                </FantasyButton>
              </div>
            </div>

            <div className="text-[10px] text-[#A9A5C8]">
              今日剩余奖励次数：{quota.remainingTotal} / {AD_LIMITS.maxDailyTotal} · 完整观看后方可获得奖励
            </div>
          </>
        )}
      </div>
    </ModalPanel>
  );
};
