import React, { useEffect, useRef, useState } from 'react';
import { HelpCircle, LockOpen, Shield, Skull } from 'lucide-react';
import { DIFFICULTY_CONFIG } from '../config/gameConfig';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import {
  ArcaneCountdownRing,
  ArcaneHeader,
  GradientButton,
  ModalPanel,
  OrnateFrame,
} from '../components/ui';
import { AnimationManager } from '../effects/AnimationManager';
import { AudioManager } from '../effects/AudioManager';
import { WeChatAdapter } from '../platform/WeChatAdapter';
import { useGame } from '../systems/GameStore';

export const ObservationScene: React.FC = () => {
  const { activeSession, beginQuizPhase, navigate, settings } = useGame();
  const [confirmExit, setConfirmExit] = useState(false);

  const difficulty = activeSession?.difficulty ?? 'normal';
  const wallpaperId = activeSession?.wallpaperId ?? 'wp_01';
  const wallpaper = WALLPAPER_MAP[wallpaperId];
  const diffCfg = DIFFICULTY_CONFIG[difficulty];
  const totalSeconds = diffCfg.observeSeconds;

  // Wall-clock deadline (never pauses, never depends on animation frames — §4.2 & §14.4)
  const deadlineRef = useRef<number>(Date.now() + totalSeconds * 1000);
  const lastWholeSecRef = useRef<number>(totalSeconds);
  const hidingStartedRef = useRef<boolean>(false);

  const [remainingMs, setRemainingMs] = useState<number>(totalSeconds * 1000);
  const [isHiding, setIsHiding] = useState<boolean>(false);

  useEffect(() => {
    if (!activeSession) {
      navigate('levels');
      return;
    }

    deadlineRef.current = Date.now() + totalSeconds * 1000;
    lastWholeSecRef.current = totalSeconds;
    hidingStartedRef.current = false;
    setIsHiding(false);
    setRemainingMs(totalSeconds * 1000);

    const interval = window.setInterval(() => {
      const left = Math.max(0, deadlineRef.current - Date.now());
      setRemainingMs(left);

      const whole = Math.ceil(left / 1000);
      if (whole !== lastWholeSecRef.current && whole > 0) {
        lastWholeSecRef.current = whole;
        if (whole === 1) {
          AudioManager.playFinalBell();
          WeChatAdapter.vibrateShort(settings.hapticsEnabled, 'medium');
        } else if (whole <= 5) {
          AudioManager.playCountdownTick(whole <= 3);
        }
      }

      if (left <= 0 && !hidingStartedRef.current) {
        hidingStartedRef.current = true;
        window.clearInterval(interval);
        setIsHiding(true);
        AnimationManager.scheduleTimeout('observe', () => {
          beginQuizPhase();
        }, 460);
      }
    }, 80);

    return () => {
      window.clearInterval(interval);
      AnimationManager.clearScope('observe');
    };
  }, [activeSession, totalSeconds, beginQuizPhase, navigate, settings.hapticsEnabled]);

  if (!activeSession || !wallpaper) return null;

  const remainingSeconds = remainingMs / 1000;
  const elapsedSeconds = Math.min(totalSeconds, Math.max(0, totalSeconds - Math.ceil(remainingSeconds)));
  const progressPercent = Math.min(100, Math.round(((totalSeconds - remainingSeconds) / totalSeconds) * 100));

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      {/* Top Arcane Header (Matches Mockup #8) */}
      <ArcaneHeader
        title="记忆观察"
        subtitle="仔细观察，记住每一个细节"
        leftStageLabel={`第 ${String(wallpaper.stageNumber).padStart(2, '0')} 关`}
        leftStageSub={wallpaper.title}
        onBack={() => setConfirmExit(true)}
        rightSlot={
          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap bg-[#2B2435]/85"
            style={{
              color: '#F6D788',
              borderColor: 'rgba(245, 206, 120, 0.55)',
            }}
          >
            <Shield className="w-3 h-3 text-[#F6D788]" />
            {diffCfg.label}
          </span>
        }
      />

      {/* Center: Arcane Countdown Ring + Ornate Framed Full Artwork */}
      <div className="flex-1 flex flex-col items-center justify-center px-3.5 py-2.5 gap-3">
        <ArcaneCountdownRing
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
          size={112}
          label="秒后开始记忆挑战"
        />

        {/* Ornate Double-Gold Framed Wallpaper */}
        <div
          className={`relative w-full aspect-[1/0.98] p-1.5 rounded-2xl border border-[#F5CE78]/65 bg-gradient-to-b from-[#2A2648]/80 to-[#181830]/90 shadow-[0_14px_38px_rgba(4,5,16,0.75)] ${
            isHiding ? 'anim-blur-hide' : 'anim-blur-reveal'
          }`}
        >
          <div className="relative w-full h-full rounded-xl overflow-hidden border border-[#F5CE78]/35">
            <WallpaperCanvas
              wallpaperId={wallpaper.wallpaperId}
              locked={false}
              width={720}
              height={720}
            />
          </div>
        </div>
      </div>

      {/* Bottom Ornate Memory Guide + Footer Strip (Matches Mockup #8) */}
      <div className="px-3.5 pb-2 space-y-2.5">
        <OrnateFrame variant="gold" innerClassName="px-4 py-3 text-center space-y-1.5">
          <div className="font-display text-[17px] font-bold text-[#F8DF9D] tracking-wide">
            记住画面中的每一个细节
          </div>
          <div className="text-xs text-[#6AE2DA] tracking-[0.14em] font-medium">
            物品 · 颜色 · 数量 · 位置 · 关系
          </div>
          <div className="pt-1">
            <div className="w-full h-2 rounded-full bg-[#121328]/90 overflow-hidden border border-[#C6B3EF]/25">
              <div
                className="h-full rounded-full realm-progress-fill transition-all duration-150"
                style={{ width: `${Math.max(4, progressPercent)}%` }}
              />
            </div>
          </div>
          <div className="text-[11px] text-[#C8C3E0] font-num">
            观察阶段 {elapsedSeconds} / {totalSeconds} 秒
          </div>
        </OrnateFrame>

        <div className="flex items-center justify-between text-[11px] text-[#C4C0DB] pt-1.5 pb-1 border-t border-white/10">
          <span className="inline-flex items-center gap-1">
            <Skull className="w-3.5 h-3.5 text-[#B692FF]" />
            难度：<strong className="text-[#D4BFFF] font-medium">{diffCfg.shortLabel}</strong>
          </span>
          <span className="inline-flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-[#F5CE78]" />
            即将回答 5 道题
          </span>
          <span className="inline-flex items-center gap-1">
            <LockOpen className="w-3.5 h-3.5 text-[#F5CE78]" />
            记忆成功可解锁壁纸
          </span>
        </div>
      </div>

      {/* Exit warning modal (timer continues running — no pause exploit!) */}
      <ModalPanel
        open={confirmExit}
        onClose={() => setConfirmExit(false)}
        title="放弃本次观察？"
      >
        <p className="text-xs text-[#C6C0DF] leading-relaxed mb-4">
          观察倒计时不可暂停。如果现在退出，本次挑战将直接中止且不会保留进度。
        </p>
        <div className="grid grid-cols-2 gap-3">
          <GradientButton variant="secondary" size="sm" onClick={() => setConfirmExit(false)}>
            继续观察
          </GradientButton>
          <GradientButton
            variant="primary"
            size="sm"
            onClick={() => {
              setConfirmExit(false);
              navigate('levels');
            }}
          >
            确认退出
          </GradientButton>
        </div>
      </ModalPanel>
    </div>
  );
};
