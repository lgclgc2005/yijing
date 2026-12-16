import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  LockOpen,
  Play,
  Shield,
  Skull,
  XCircle,
} from 'lucide-react';
import { DIFFICULTY_CONFIG, EXP_RULES, QUESTION_COUNT_PER_CHALLENGE } from '../config/gameConfig';
import { WALLPAPER_MAP } from '../data/wallpapers';
import {
  ArcaneCountdownRing,
  ArcaneHeader,
  FantasyButton,
  GradientButton,
  OrnateFrame,
  ProgressIndicator,
} from '../components/ui';
import { AnimationManager } from '../effects/AnimationManager';
import { AudioManager } from '../effects/AudioManager';
import { useGame } from '../systems/GameStore';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizScene: React.FC = () => {
  const { activeSession, submitQuizAnswer, advanceQuizOrFinish, navigate } = useGame();

  const difficulty = activeSession?.difficulty ?? 'normal';
  const diffCfg = DIFFICULTY_CONFIG[difficulty];
  const questionSeconds = diffCfg.questionSeconds;
  const currentIndex = activeSession?.currentIndex ?? 0;
  const currentQuestion = activeSession?.questions[currentIndex];
  const wallpaper = activeSession ? WALLPAPER_MAP[activeSession.wallpaperId] : undefined;

  const deadlineRef = useRef<number>(Date.now() + questionSeconds * 1000);
  const qStartRef = useRef<number>(Date.now());
  const lockedRef = useRef<boolean>(false);
  const lastSecRef = useRef<number>(questionSeconds);

  const [remainingMs, setRemainingMs] = useState<number>(questionSeconds * 1000);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    correctIndex: number;
    timedOut: boolean;
    streak: number;
  } | null>(null);
  const [animatedExp, setAnimatedExp] = useState<number>(0);

  useEffect(() => {
    if (!activeSession || !currentQuestion) {
      navigate('levels');
      return;
    }

    qStartRef.current = Date.now();
    deadlineRef.current = Date.now() + questionSeconds * 1000;
    lockedRef.current = false;
    lastSecRef.current = questionSeconds;
    setSelectedIdx(null);
    setFeedback(null);
    setAnimatedExp(0);
    setRemainingMs(questionSeconds * 1000);

    const interval = window.setInterval(() => {
      if (lockedRef.current) return;
      const left = Math.max(0, deadlineRef.current - Date.now());
      setRemainingMs(left);

      const whole = Math.ceil(left / 1000);
      if (whole !== lastSecRef.current && whole > 0 && whole <= 3) {
        lastSecRef.current = whole;
        AudioManager.playCountdownTick(true);
      }

      if (left <= 0 && !lockedRef.current) {
        lockedRef.current = true;
        window.clearInterval(interval);
        const res = submitQuizAnswer(null, questionSeconds * 1000);
        setFeedback({
          isCorrect: false,
          correctIndex: res.correctIndex,
          timedOut: true,
          streak: res.newStreak,
        });
        AnimationManager.scheduleTimeout('quiz', () => {
          advanceQuizOrFinish();
        }, 1250);
      }
    }, 80);

    return () => {
      window.clearInterval(interval);
      AnimationManager.clearScope('quiz');
    };
  }, [currentIndex, activeSession?.sessionId, questionSeconds]);

  useEffect(() => {
    if (!feedback?.isCorrect) return;
    let current = 0;
    const stepTimer = window.setInterval(() => {
      current += 1;
      setAnimatedExp(current);
      if (current >= EXP_RULES.perCorrectAnswer) {
        window.clearInterval(stepTimer);
      }
    }, 70);
    return () => window.clearInterval(stepTimer);
  }, [feedback]);

  if (!activeSession || !currentQuestion || !wallpaper) return null;

  const handleSelectOption = (idx: number) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setSelectedIdx(idx);
    const spent = Date.now() - qStartRef.current;
    const res = submitQuizAnswer(idx, spent);
    setFeedback({
      isCorrect: res.isCorrect,
      correctIndex: res.correctIndex,
      timedOut: false,
      streak: res.newStreak,
    });
    AnimationManager.scheduleTimeout('quiz', () => {
      advanceQuizOrFinish();
    }, res.isCorrect ? 1150 : 1250);
  };

  const handleManualNext = () => {
    AnimationManager.clearScope('quiz');
    advanceQuizOrFinish();
  };

  const progressResults = Array.from({ length: QUESTION_COUNT_PER_CHALLENGE }).map((_, idx) => {
    const ans = activeSession.answers[idx];
    if (!ans) return 'pending' as const;
    return ans.isCorrect ? ('correct' as const) : ('wrong' as const);
  });

  const showCorrectOverlay = feedback?.isCorrect === true;

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      {/* Top Arcane Header (Strictly NO wallpaper thumbnail shown — §4.2!) */}
      <ArcaneHeader
        title="记忆挑战"
        leftStageLabel={`第 ${String(wallpaper.stageNumber).padStart(2, '0')} 关`}
        leftStageSub={wallpaper.title}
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

      {/* Luminous 5-Node Progress Timeline */}
      <div className="pt-3 px-4">
        <ProgressIndicator
          total={QUESTION_COUNT_PER_CHALLENGE}
          currentIndex={currentIndex}
          results={progressResults}
        />
      </div>

      {/* Main Content: Question + 4 Options (Mockup #1) OR Golden Correct Feedback (Mockup #5) */}
      <div className="flex-1 flex flex-col justify-center px-4 py-3">
        {showCorrectOverlay ? (
          <div className="space-y-4 text-center anim-fade-scale">
            {/* Real Painterly 3D Sunburst Golden Checkmark Emblem */}
            <div className="relative mx-auto w-[250px] h-[146px] flex items-center justify-center">
              <img
                src="/assets/game/icon_correct_emblem.jpg"
                alt="回答正确"
                draggable={false}
                className="w-full h-full object-contain mix-blend-screen select-none"
                style={{
                  maskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, black 52%, transparent 96%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 68% at 50% 50%, black 52%, transparent 96%)',
                }}
              />
            </div>

            <div className="-mt-3">
              <h2 className="font-display text-[32px] font-bold realm-gold-text leading-tight">
                回答正确！
              </h2>
              <p className="text-sm text-[#D9CFFF] mt-1">你的记忆力真不错！</p>
            </div>

            {/* Correct Answer Box */}
            <OrnateFrame variant="default" innerClassName="px-4 py-3 space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs text-[#F5D280]">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#F5D280]/60" />
                <span>✦ 正确答案 ✦</span>
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#F5D280]/60" />
              </div>
              <div className="py-2 px-4 rounded-xl bg-gradient-to-b from-[#493E4A]/70 to-[#2C2538]/85 border border-[#F5CE78]/55 inline-flex items-center justify-center gap-2 w-full">
                <span className="text-base font-bold text-[#FFF3D1]">
                  {currentQuestion.options[feedback.correctIndex]}
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#F5CE78] shrink-0" />
              </div>
            </OrnateFrame>

            {/* 3 Ornate Reward Cards */}
            <div className="grid grid-cols-3 gap-2.5">
              <OrnateFrame variant="gold" innerClassName="p-2.5 flex flex-col items-center">
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-b from-[#FCE199] to-[#C28629] text-[10px] font-bold text-[#221506] mb-1">
                  EXP
                </span>
                <div className="font-num text-2xl font-bold realm-gold-text">+{animatedExp}</div>
                <div className="text-[10px] text-[#D2C9E8]">EXP</div>
              </OrnateFrame>

              <OrnateFrame variant="default" innerClassName="p-2.5 flex flex-col items-center">
                <span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#F59B42] to-[#A64024] border border-[#FFE0A3]/70 flex items-center justify-center mb-1">
                  <Flame className="w-4 h-4 text-[#FFF4D1]" />
                </span>
                <div className="text-[10px] text-[#C8C3E0]">连续答对</div>
                <div className="font-num text-base font-bold text-[#FFE8A3]">+{feedback.streak} 题</div>
              </OrnateFrame>

              <OrnateFrame variant="default" innerClassName="p-2.5 flex flex-col items-center">
                <span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#8F6AF2] to-[#4A2E9C] border border-[#D4C0FF]/70 flex items-center justify-center mb-1">
                  <Clock className="w-4 h-4 text-[#EFE6FF]" />
                </span>
                <div className="text-[10px] text-[#C8C3E0]">当前进度</div>
                <div className="font-num text-base font-bold text-[#FFE8A3]">
                  {currentIndex + 1} / {QUESTION_COUNT_PER_CHALLENGE}
                </div>
              </OrnateFrame>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="text-xs text-[#F5D280]">✦ 下一题即将开始 ✦</div>
              <div className="px-4">
                <FantasyButton fullWidth size="md" onClick={handleManualNext}>
                  <span>
                    {currentIndex + 1 < QUESTION_COUNT_PER_CHALLENGE ? '继续挑战' : '查看挑战成绩'}
                  </span>
                  <Play className="w-3.5 h-3.5 fill-[#FFE9A6] text-[#FFE9A6]" />
                </FantasyButton>
              </div>
              <div className="text-[11px] text-[#A9A5C8]">
                {currentIndex + 1 < QUESTION_COUNT_PER_CHALLENGE
                  ? `第 ${currentIndex + 2} 题即将加载 · 记忆准备`
                  : '即将揭晓本次记忆挑战成绩'}
              </div>
            </div>
          </div>
        ) : (
          <div key={currentQuestion.questionId} className="space-y-3.5 anim-fade-up">
            {/* Ornate Question Card (Matches Mockup #1) */}
            <OrnateFrame variant="purple" innerClassName="px-4 py-5 text-center space-y-2.5">
              <div className="flex items-center justify-center gap-2">
                <span className="w-7 h-px bg-gradient-to-r from-transparent to-[#5ED9D1]/70" />
                <span className="px-3.5 py-0.5 rounded-full bg-[#193048]/80 border border-[#65E0D8]/75 text-xs font-semibold text-[#89F2EB] tracking-wider shadow-[0_0_12px_rgba(94,217,209,0.28)]">
                  {currentQuestion.type}
                </span>
                <span className="w-7 h-px bg-gradient-to-l from-transparent to-[#5ED9D1]/70" />
              </div>

              <h2 className="font-display text-[20px] font-bold text-[#FFF6DC] leading-snug text-balance">
                {currentQuestion.questionText}
              </h2>

              <p className="text-xs text-[#7DDAD5]">
                {feedback?.timedOut
                  ? '答题时间已到，已自动判定本题未答对'
                  : '回忆刚才观察到的画面'}
              </p>
            </OrnateFrame>

            {/* 4 Ornate Translucent Option Bars with Medallion A/B/C/D (Matches Mockup #1) */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrectOpt = feedback && idx === feedback.correctIndex;
                const isWrongSelected = feedback && isSelected && !feedback.isCorrect;

                let stateCls = 'quiz-option-bar text-[#FFF4DC]';
                if (isCorrectOpt) {
                  stateCls =
                    'bg-gradient-to-b from-[#1E4F40]/90 to-[#133229]/95 border-[#65D9A1] text-white shadow-[0_0_18px_rgba(101,217,161,0.35)]';
                } else if (isWrongSelected) {
                  stateCls =
                    'bg-gradient-to-b from-[#592330]/90 to-[#381620]/95 border-[#F07883] text-white anim-shake';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => handleSelectOption(idx)}
                    style={{ animationDelay: `${idx * 75}ms` }}
                    className={`w-full min-h-[54px] px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition-all duration-150 active:scale-[0.97] cursor-pointer disabled:cursor-default anim-fade-up ${stateCls}`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="relative w-9 h-9 rounded-full bg-gradient-to-b from-[#3E356B] to-[#231F44] border-[1.5px] border-[#F5CE78]/85 flex items-center justify-center font-latin font-bold text-base text-[#FFE7A6] shrink-0 shadow-[0_0_10px_rgba(245,206,120,0.28)]">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="text-[15px] font-semibold leading-snug">{opt}</span>
                    </span>
                    {isCorrectOpt && <CheckCircle2 className="w-5 h-5 text-[#65D9A1] shrink-0" />}
                    {isWrongSelected && <XCircle className="w-5 h-5 text-[#F07883] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {feedback && !feedback.isCorrect && (
              <div className="text-center pt-1">
                <GradientButton size="sm" variant="secondary" onClick={handleManualNext}>
                  {currentIndex + 1 < QUESTION_COUNT_PER_CHALLENGE ? '进入下一题' : '查看结算成绩'}
                </GradientButton>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Arcane Countdown Ring + Slim Footer Strip */}
      <footer className="px-3.5 pb-2 space-y-2">
        {!showCorrectOverlay && (
          <div className="flex flex-col items-center gap-1">
            <ArcaneCountdownRing
              remainingSeconds={remainingMs / 1000}
              totalSeconds={questionSeconds}
              size={94}
              label="秒"
            />
            <div className="text-[11px] text-[#E6D6A7]">选择你记忆中的正确答案</div>
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-[#C4C0DB] pt-1.5 pb-1 border-t border-white/10">
          <span className="inline-flex items-center gap-1">
            <Skull className="w-3.5 h-3.5 text-[#B692FF]" />
            难度：<strong className="text-[#D4BFFF] font-medium">{diffCfg.shortLabel}</strong>
          </span>
          <span>
            {showCorrectOverlay
              ? '连胜奖励加成中'
              : `当前第 ${currentIndex + 1} 题 · 剩余 ${Math.max(
                  0,
                  QUESTION_COUNT_PER_CHALLENGE - currentIndex - 1
                )} 题`}
          </span>
          <span className="inline-flex items-center gap-1">
            <LockOpen className="w-3.5 h-3.5 text-[#F5CE78]" />
            答对解锁壁纸
          </span>
        </div>
      </footer>
    </div>
  );
};
