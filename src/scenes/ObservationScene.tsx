import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { DIFFICULTY_CONFIG } from '../config/gameConfig';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import { GradientButton, ModalPanel } from '../components/ui';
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
  const displaySec = Math.ceil(remainingSeconds);
  const ratio = Math.max(0, Math.min(1, remainingSeconds / Math.max(1, totalSeconds)));
  const progressPercent = Math.min(100, Math.max(0, Math.round((1 - ratio) * 100)));
  const isUrgent = remainingSeconds <= 3;
  const isWarn = remainingSeconds <= 5 && remainingSeconds > 3;

  // Compact circular countdown ring geometry (44x44)
  const ringSize = 44;
  const ringStroke = 3.5;
  const ringRadius = (ringSize - ringStroke * 2) / 2;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - ratio);

  return (
    <div className="relative flex-1 min-h-screen h-[100dvh] w-full overflow-hidden bg-[#0D0F21]">
      {/* Full-Screen 9:16 Mobile Wallpaper Layer */}
      <div
        className={`absolute inset-0 w-full h-full ${
          isHiding ? 'anim-blur-hide' : 'anim-blur-reveal'
        }`}
      >
        <WallpaperCanvas
          wallpaperId={wallpaper.wallpaperId}
          variant="vertical"
          locked={false}
          width={720}
          height={1280}
        />
      </div>

      {/* Minimal Floating Top-Left Back Button (Unobtrusive) */}
      <button
        type="button"
        onClick={() => setConfirmExit(true)}
        aria-label="退出观察"
        className="absolute top-3 left-3 z-20 w-8 h-8 rounded-full bg-[#101228]/50 border border-white/18 backdrop-blur-md flex items-center justify-center text-[#F6DF9E] hover:border-[#F5CE78]/70 active:scale-90 transition-all cursor-pointer shadow-md"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Ultra-Compact Bottom Countdown & Hint Dock (Minimal Footprint) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-3 pt-7 bg-gradient-to-t from-[#090B1A]/92 via-[#090B1A]/48 to-transparent">
        <div
          className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-[#13142B]/80 backdrop-blur-md border transition-colors ${
            isUrgent
              ? 'border-[#F07883]/75 shadow-[0_0_20px_rgba(240,120,131,0.35)]'
              : 'border-[#F5CE78]/35 shadow-[0_8px_24px_rgba(4,5,16,0.55)]'
          }`}
        >
          {/* Compact Mini Countdown Ring */}
          <div
            className={`relative shrink-0 flex items-center justify-center ${
              isUrgent ? 'anim-urgent' : ''
            }`}
            style={{ width: ringSize, height: ringSize }}
          >
            <svg width={ringSize} height={ringSize} className="-rotate-90">
              <defs>
                <linearGradient id="obsMiniRingGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={isUrgent ? '#FF9AA2' : '#FFE7A1'} />
                  <stop offset="50%" stopColor={isUrgent ? '#F07883' : '#B189FF'} />
                  <stop offset="100%" stopColor={isUrgent ? '#D94A5A' : '#6BE5DE'} />
                </linearGradient>
              </defs>
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={ringRadius}
                fill="rgba(12,13,28,0.72)"
                stroke="rgba(210,196,255,0.18)"
                strokeWidth={ringStroke}
              />
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={ringRadius}
                fill="none"
                stroke="url(#obsMiniRingGrad)"
                strokeWidth={ringStroke}
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                style={{ transition: 'stroke-dashoffset 120ms linear' }}
              />
            </svg>
            <span
              className={`absolute font-display text-[15px] font-bold leading-none ${
                isUrgent
                  ? 'text-[#FF8A95]'
                  : isWarn
                  ? 'text-[#F6D788]'
                  : 'text-[#FFF4D6]'
              }`}
            >
              {String(displaySec).padStart(2, '0')}
            </span>
          </div>

          {/* Compact Hint Text + Slim Progress Bar */}
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-[#FFF3D1] truncate">
                仔细观察画面细节，{displaySec} 秒后开始答题
              </span>
              <span className="shrink-0 text-[10px] font-medium text-[#D4BFFF] bg-[#252445]/85 border border-[#B592FF]/35 px-1.5 py-0.5 rounded-md whitespace-nowrap">
                第{String(wallpaper.stageNumber).padStart(2, '0')}关 · {diffCfg.shortLabel}
              </span>
            </div>

            <div className="w-full h-1 rounded-full bg-white/12 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-150"
                style={{
                  width: `${Math.max(3, progressPercent)}%`,
                  background: isUrgent
                    ? 'linear-gradient(90deg, #F07883, #FF9AA2)'
                    : 'linear-gradient(90deg, #F2C66D, #A782FF, #5ED9D1)',
                }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#C8C3E0]/85">
              <span className="truncate">物品 · 颜色 · 数量 · 位置 · 关系</span>
              <span className="shrink-0 text-[#6AE2DA]">即将回答 5 题</span>
            </div>
          </div>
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
