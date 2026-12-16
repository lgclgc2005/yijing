import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Coins,
  Gem,
  Lock,
  PlayCircle,
  RotateCcw,
  Share2,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { DIFFICULTY_CONFIG, RARITY_CONFIG } from '../config/gameConfig';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import {
  ArcaneHeader,
  FantasyButton,
  OrnamentDivider,
  OrnateFrame,
  RuneCircleBackdrop,
  WingedTitle,
} from '../components/ui';
import { AnimationManager } from '../effects/AnimationManager';
import { AudioManager } from '../effects/AudioManager';
import { ParticleManager } from '../effects/ParticleManager';
import { ChallengeSystem } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';

export const ChallengeResultScene: React.FC = () => {
  const {
    lastResult,
    collection,
    settings,
    startChallenge,
    openWallpaperPreview,
    openSharePoster,
    openAdModal,
    canWatchAd,
    navigate,
  } = useGame();

  const [unlockPhase, setUnlockPhase] = useState<'crystal' | 'revealed'>('crystal');
  const [displayExp, setDisplayExp] = useState(0);
  const [displayCoins, setDisplayCoins] = useState(0);

  const wallpaper = lastResult ? WALLPAPER_MAP[lastResult.wallpaperId] : undefined;
  const isSuccess = Boolean(lastResult?.unlockedWallpaper);

  useEffect(() => {
    if (!lastResult || !wallpaper) {
      navigate('home');
      return;
    }

    if (isSuccess) {
      AudioManager.playUnlock();
      if (!settings.animationsEnabled) {
        setUnlockPhase('revealed');
      } else {
        setUnlockPhase('crystal');
        AnimationManager.scheduleTimeout('result_unlock', () => {
          ParticleManager.emit('unlock', 0.5, 0.36);
          setUnlockPhase('revealed');
        }, 1250);
      }
    } else {
      AudioManager.playFail();
      ParticleManager.emit('crystal_shatter', 0.5, 0.3);
      setUnlockPhase('revealed');
    }

    const steps = 20;
    let tick = 0;
    const timer = window.setInterval(() => {
      tick++;
      const ratio = Math.min(1, tick / steps);
      setDisplayExp(Math.round(lastResult.expGained * ratio));
      setDisplayCoins(Math.round(lastResult.coinsGained * ratio));
      if (tick >= steps) {
        window.clearInterval(timer);
        ParticleManager.emit('coins', 0.5, 0.68);
      }
    }, 32);

    return () => {
      window.clearInterval(timer);
      AnimationManager.clearScope('result_unlock');
    };
  }, [lastResult?.recordId, isSuccess, settings.animationsEnabled]);

  if (!lastResult || !wallpaper) return null;

  const diffCfg = DIFFICULTY_CONFIG[lastResult.difficulty];
  const rarityCfg = RARITY_CONFIG[wallpaper.rarity];
  const existingRecord = collection[wallpaper.wallpaperId];
  const bestCorrect = Math.max(existingRecord?.bestCorrect ?? 0, lastResult.correctCount);
  const doubleExpAd = canWatchAd('double_exp');
  const failRetryAd = canWatchAd('fail_retry');

  // Screen 06: Challenge Success & Crystal Unlock Ceremony (Matches Mockup #6)
  if (isSuccess) {
    return (
      <div className="flex-1 flex flex-col justify-between min-h-screen pb-4">
        {/* Top bar */}
        <ArcaneHeader
          title=""
          leftStageLabel={`第 ${String(wallpaper.stageNumber).padStart(2, '0')} 关`}
          leftStageSub={wallpaper.title}
          onBack={() => navigate('levels')}
          rightSlot={
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-[#F5CE78]/55 bg-[#2B2435]/85 text-[#F6D788]">
              <Shield className="w-3 h-3" />
              {diffCfg.label}
            </span>
          }
        />

        <div className="px-4 pt-1 space-y-3 flex-1 flex flex-col justify-between">
          {/* Winged Golden Title */}
          <div className="anim-fade-up">
            <WingedTitle
              title="记忆挑战成功！"
              subtitle={`你成功记住了${wallpaper.title}的秘密`}
              size="lg"
            />
          </div>

          {/* Centerpiece: Crystal Charge -> Gold-Framed Wallpaper with Rune Circle */}
          <div className="relative flex flex-col items-center justify-center min-h-[268px]">
            <RuneCircleBackdrop
              size={290}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-85"
            />

            {unlockPhase === 'crystal' ? (
              <button
                type="button"
                onClick={() => {
                  AnimationManager.skipScope('result_unlock');
                  setUnlockPhase('revealed');
                }}
                className="relative z-10 flex flex-col items-center gap-3 cursor-pointer"
              >
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <img
                    src="/assets/game/icon_crystal.jpg"
                    alt="记忆水晶"
                    className="w-32 h-32 object-contain mix-blend-screen anim-float"
                    style={{
                      maskImage: 'radial-gradient(circle, black 50%, transparent 94%)',
                      WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 94%)',
                    }}
                  />
                </div>
                <span className="text-xs text-[#F7D788]">记忆水晶绽放中…（轻触跳过）</span>
              </button>
            ) : (
              <div className="relative z-10 w-[236px] anim-fade-scale">
                {/* Golden Ribbon Banner perched on top of the frame */}
                <div className="relative z-20 -mb-3 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-b from-[#FCE199] via-[#E5B04D] to-[#B67B24] border border-[#FFF7D6] text-xs font-bold text-[#2A1806] shadow-[0_4px_14px_rgba(242,198,109,0.5)]">
                    <span>✦</span>
                    <span>
                      {wallpaper.rarity} {rarityCfg.label}壁纸
                    </span>
                    <span>✦</span>
                  </span>
                </div>

                {/* Gold Ornate Framed Wallpaper */}
                <div
                  onClick={() => openWallpaperPreview(wallpaper.wallpaperId)}
                  className="relative p-1.5 rounded-2xl border-2 border-[#F5CE78] bg-gradient-to-b from-[#3A3154] to-[#1A1934] shadow-[0_0_32px_rgba(242,198,109,0.35)] cursor-pointer"
                >
                  <div className="aspect-[1/1.08] rounded-xl overflow-hidden border border-[#FFE9A8]/45">
                    <WallpaperCanvas wallpaperId={wallpaper.wallpaperId} width={480} height={520} />
                  </div>

                  {/* Overlapping bottom nameplate */}
                  <div className="-mt-6 mx-3 relative z-10 px-3 py-1.5 rounded-xl bg-gradient-to-b from-[#3B334D]/96 to-[#211E36]/98 border border-[#F5CE78]/75 text-center shadow-lg">
                    <div className="font-display text-base font-bold text-[#FFF6DC] leading-tight">
                      {wallpaper.title}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[10px] text-[#FFE5A0] mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-[#65D9A1]" />
                      <span>{lastResult.isFirstUnlock ? '已成功加入你的收藏馆' : '已收录于你的收藏馆'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3 Ornate Metric Cards */}
          <div className="grid grid-cols-3 gap-2">
            <OrnateFrame variant="default" innerClassName="py-2 px-1 text-center">
              <div className="text-[10px] text-[#BDB9D6]">正确题数</div>
              <div className="font-num text-base font-bold text-[#FFF4D6] mt-0.5">
                {lastResult.correctCount} / {lastResult.totalQuestions}
              </div>
            </OrnateFrame>
            <OrnateFrame variant="default" innerClassName="py-2 px-1 text-center">
              <div className="text-[10px] text-[#BDB9D6]">正确率</div>
              <div className="font-num text-base font-bold text-[#FFE8A3] mt-0.5">
                {lastResult.accuracy}%
              </div>
            </OrnateFrame>
            <OrnateFrame variant="default" innerClassName="py-2 px-1 text-center">
              <div className="text-[10px] text-[#BDB9D6]">挑战难度</div>
              <div className="text-base font-bold text-[#DFD1FF] mt-0.5">{diffCfg.shortLabel}</div>
            </OrnateFrame>
          </div>

          {/* Rewards Strip */}
          <OrnateFrame variant="default" innerClassName="px-3 py-2 space-y-1.5">
            <OrnamentDivider label="获得奖励" className="!text-[11px]" />
            <div className="flex flex-wrap items-center justify-around gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-num font-bold text-[#FFE7A6]">
                <Sparkles className="w-3.5 h-3.5 text-[#F5CE78]" />+{displayExp} EXP
              </span>
              <span className="inline-flex items-center gap-1 font-num font-bold text-[#FFE7A6]">
                <Coins className="w-3.5 h-3.5 text-[#F5CE78]" />+{displayCoins} 金币
              </span>
              <span className="inline-flex items-center gap-1 font-num font-bold text-[#7EE7E1]">
                <Trophy className="w-3.5 h-3.5 text-[#7EE7E1]" />+{lastResult.competitiveScoreGained} 积分
              </span>
            </div>
          </OrnateFrame>

          {/* Optional Double EXP Ad */}
          {!lastResult.doubledExp && doubleExpAd.allowed && (
            <button
              type="button"
              onClick={() => openAdModal('double_exp')}
              className="w-full py-2 px-3 rounded-xl bg-[#2A2346]/85 border border-[#F5CE78]/50 text-xs text-[#FFE6A3] flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 text-[#F5CE78]" />
              观看视频，获得双倍经验（不影响竞技积分）
            </button>
          )}

          {/* Bottom Actions (Matches Mockup #6) */}
          <div className="space-y-2 px-2">
            <FantasyButton
              size="lg"
              fullWidth
              shimmer
              onClick={() => openWallpaperPreview(wallpaper.wallpaperId)}
            >
              收藏并查看壁纸
            </FantasyButton>

            <div className="flex justify-center">
              <FantasyButton
                variant="slate"
                size="sm"
                className="min-w-[180px]"
                onClick={() => startChallenge(wallpaper.wallpaperId, lastResult.difficulty)}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                再挑战一次
              </FantasyButton>
            </div>

            <div className="flex items-center justify-center gap-5 pt-0.5">
              <button
                type="button"
                onClick={() => openSharePoster(lastResult)}
                className="inline-flex items-center gap-1.5 text-xs text-[#E8DFC8] hover:text-[#F5CE78] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#F5CE78]" />
                分享我的成绩
              </button>
              {lastResult.pkMatchId && (
                <button
                  type="button"
                  onClick={() => navigate('pk')}
                  className="inline-flex items-center gap-1.5 text-xs text-[#7EE7E1] hover:underline cursor-pointer"
                >
                  返回好友对决
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Screen 05: Challenge Fail (Matches Mockup #2)
  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen pb-4">
      <ArcaneHeader
        title="挑战结束"
        leftStageLabel={`第 ${String(wallpaper.stageNumber).padStart(2, '0')} 关`}
        leftStageSub={wallpaper.title}
        onBack={() => navigate('levels')}
        rightSlot={
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-[#F5CE78]/55 bg-[#2B2435]/85 text-[#F6D788]">
            <Shield className="w-3 h-3" />
            {diffCfg.label}
          </span>
        }
      />

      <div className="px-4 pt-3 flex-1 flex flex-col justify-between gap-3">
        {/* Heading + Real Amethyst Crystal inside Arcane Rune Circle */}
        <div className="text-center anim-fade-up">
          <h1 className="font-display text-[28px] font-bold realm-gold-purple-text">
            差一点就成功了
          </h1>

          <div className="relative mx-auto w-[210px] h-[190px] flex items-center justify-center -my-1">
            <RuneCircleBackdrop
              size={220}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-90"
            />
            <img
              src="/assets/game/icon_crystal.jpg"
              alt="记忆水晶"
              draggable={false}
              className="relative z-10 w-[138px] h-[138px] object-contain mix-blend-screen anim-float select-none"
              style={{
                maskImage: 'radial-gradient(circle, black 50%, transparent 94%)',
                WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 94%)',
              }}
            />
          </div>

          <div className="font-display text-[42px] font-bold leading-none">
            <span className="realm-gold-text">{lastResult.correctCount}</span>
            <span className="text-[#B69BFF] text-3xl mx-0.5">/</span>
            <span className="text-[#C7ACFF]">{lastResult.totalQuestions}</span>
          </div>
          <div className="text-xs text-[#C6C0DF] mt-1">答对题数</div>
          <p className="text-xs text-[#E2DCF5] mt-1.5">再仔细观察一次，你一定能记住更多细节。</p>
        </div>

        {/* 4-Column Translucent Metric Bar (Matches Mockup #2) */}
        <div className="realm-glass rounded-2xl px-2 py-3 grid grid-cols-4 divide-x divide-white/10 text-center">
          <div className="px-1">
            <div className="font-num text-sm font-bold text-[#FFE8A3] flex items-center justify-center gap-0.5">
              <Gem className="w-3.5 h-3.5 text-[#F5CE78]" />+{displayExp}
            </div>
            <div className="text-[10px] text-[#B8B4D4] mt-0.5">获得经验</div>
          </div>
          <div className="px-1">
            <div className="font-num text-sm font-bold text-[#FFE8A3] flex items-center justify-center gap-0.5">
              <Coins className="w-3.5 h-3.5 text-[#F5CE78]" />+{displayCoins}
            </div>
            <div className="text-[10px] text-[#B8B4D4] mt-0.5">获得金币</div>
          </div>
          <div className="px-1">
            <div className="font-num text-sm font-bold text-[#C8B2FF]">{lastResult.accuracy}%</div>
            <div className="text-[10px] text-[#B8B4D4] mt-0.5">正确率</div>
          </div>
          <div className="px-1">
            <div className="font-num text-sm font-bold text-[#FFE8A3] flex items-center justify-center gap-0.5">
              <Trophy className="w-3.5 h-3.5 text-[#F5CE78]" />
              {bestCorrect}题
            </div>
            <div className="text-[10px] text-[#B8B4D4] mt-0.5">最佳纪录</div>
          </div>
        </div>

        {/* Blurred Locked Wallpaper Preview Card (Matches Mockup #2) */}
        <div className="relative h-[138px] rounded-2xl overflow-hidden border border-[#C6B3EF]/35 shadow-lg">
          <WallpaperCanvas wallpaperId={wallpaper.wallpaperId} locked width={520} height={240} />
          <div className="absolute inset-0 bg-[#101124]/45 flex flex-col items-center justify-center text-center p-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#FFE6A3] to-[#C6892C] flex items-center justify-center shadow-[0_0_16px_rgba(242,198,109,0.5)] mb-1.5">
              <Lock className="w-5 h-5 text-[#2C1804]" />
            </div>
            <div className="font-bold text-base text-[#FFF4DC] drop-shadow">
              尚未解锁 · {wallpaper.title}
            </div>
            <div className="text-[11px] text-[#E6E0F7] mt-0.5">
              {ChallengeSystem.getUnlockRequirementText(wallpaper.wallpaperId)}
            </div>
          </div>
        </div>

        {/* Rewarded Ad + Bottom Action Buttons */}
        <div className="space-y-2.5 px-2">
          {failRetryAd.allowed && (
            <button
              type="button"
              onClick={() =>
                openAdModal('fail_retry', {
                  wallpaperId: wallpaper.wallpaperId,
                  difficulty: lastResult.difficulty,
                })
              }
              className="w-full py-2 px-3 rounded-xl bg-[#272246]/75 border border-[#B69BFF]/40 text-xs text-[#DFD3FF] flex items-center justify-center gap-1.5 hover:border-[#F5CE78]/65 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 text-[#B69BFF]" />
              观看视频，获得一次额外挑战机会
            </button>
          )}

          <FantasyButton
            size="lg"
            fullWidth
            shimmer
            onClick={() => startChallenge(wallpaper.wallpaperId, lastResult.difficulty)}
          >
            重新挑战
          </FantasyButton>

          <button
            type="button"
            onClick={() => navigate('levels')}
            className="w-full min-h-[44px] rounded-xl bg-gradient-to-b from-[#3A3B5E]/85 to-[#252642]/92 border border-[#B5A9D8]/35 text-sm font-semibold text-[#EAE6F7] hover:border-[#F5CE78]/55 active:scale-[0.98] transition-all cursor-pointer"
          >
            领取基础奖励
          </button>
        </div>
      </div>
    </div>
  );
};
