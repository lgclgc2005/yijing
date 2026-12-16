import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ACHIEVEMENT_DEFINITIONS,
  AD_LIMITS,
  CHECK_IN_REWARDS,
  getTitleForLevel,
  LEVEL_MILESTONES,
} from '../config/gameConfig';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { AnimationManager } from '../effects/AnimationManager';
import { AudioManager } from '../effects/AudioManager';
import { ParticleManager } from '../effects/ParticleManager';
import { WeChatAdapter } from '../platform/WeChatAdapter';
import {
  AchievementRecord,
  ActiveChallengeSession,
  ActivityChestRecord,
  AdSceneType,
  AdUsageState,
  ChallengeAnswerRecord,
  ChallengeRecord,
  CheckInState,
  CollectionRecord,
  DailyTaskRecord,
  Difficulty,
  FriendChallenge,
  GameSettings,
  LevelUpPayload,
  PlayerProfile,
  ScreenId,
  ToastItem,
} from '../types/game';
import {
  AchievementSystem,
  ChallengeSystem,
  createInitialCollection,
  createInitialProfile,
  DailyTaskSystem,
  FriendChallengeSystem,
  getTodayKey,
  ProgressionSystem,
  RewardSystem,
} from './GameLogic';

const STORAGE_KEY = 'memory_realm_save_v2';

interface PersistedState {
  profile: PlayerProfile;
  collection: Record<string, CollectionRecord>;
  achievements: Record<string, AchievementRecord>;
  dailyTasks: DailyTaskRecord[];
  activityChests: ActivityChestRecord[];
  checkIn: CheckInState;
  pkHistory: FriendChallenge[];
  recentChallenges: ChallengeRecord[];
  adUsage: AdUsageState;
  settings: GameSettings;
}

function createFreshAdUsage(): AdUsageState {
  return {
    date: getTodayKey(),
    totalUsedToday: 0,
    sceneUsage: { fail_retry: 0, double_exp: 0, daily_coins: 0, extra_theme: 0 },
  };
}

const DEFAULT_SETTINGS: GameSettings = {
  bgmEnabled: false,
  sfxEnabled: true,
  hapticsEnabled: true,
  animationsEnabled: true,
  remindersEnabled: true,
  lowPerformanceMode: false,
};

function loadInitialState(): PersistedState {
  const saved = WeChatAdapter.storageGet<PersistedState>(STORAGE_KEY);
  const today = getTodayKey();
  if (saved && saved.profile) {
    // Handle daily reset cleanly on new day
    const profile = { ...saved.profile };
    let dailyTasks = saved.dailyTasks ?? DailyTaskSystem.createFreshTasks();
    let activityChests = saved.activityChests ?? DailyTaskSystem.createFreshChests();
    let adUsage = saved.adUsage ?? createFreshAdUsage();

    if (profile.dailyResetDate !== today) {
      profile.dailyResetDate = today;
      profile.dailyChallengesToday = 0;
      profile.dailyExpToday = 0;
      profile.dailyCorrectToday = 0;
      profile.dailyUnlockedToday = 0;
      profile.dailyHardToday = 0;
      dailyTasks = DailyTaskSystem.createFreshTasks();
      activityChests = DailyTaskSystem.createFreshChests();
    }
    if (profile.dailyRankedDate !== today) {
      profile.dailyRankedDate = today;
      profile.dailyRankedCount = 0;
    }
    if (adUsage.date !== today) {
      adUsage = createFreshAdUsage();
    }
    const collection = saved.collection ?? createInitialCollection();
    const achievements = AchievementSystem.syncAchievements(
      saved.achievements ?? {},
      profile,
      collection
    );
    return {
      profile,
      collection,
      achievements,
      dailyTasks: DailyTaskSystem.syncProgress(dailyTasks, profile),
      activityChests,
      checkIn: saved.checkIn ?? { streakDays: 0, claimedDays: [], lastClaimDate: null },
      pkHistory: saved.pkHistory ?? FriendChallengeSystem.createInitialHistory(profile),
      recentChallenges: saved.recentChallenges ?? [],
      adUsage,
      settings: { ...DEFAULT_SETTINGS, ...(saved.settings ?? {}) },
    };
  }

  const profile = createInitialProfile();
  const collection = createInitialCollection();
  return {
    profile,
    collection,
    achievements: AchievementSystem.syncAchievements({}, profile, collection),
    dailyTasks: DailyTaskSystem.createFreshTasks(),
    activityChests: DailyTaskSystem.createFreshChests(),
    checkIn: { streakDays: 0, claimedDays: [], lastClaimDate: null },
    pkHistory: FriendChallengeSystem.createInitialHistory(profile),
    recentChallenges: [],
    adUsage: createFreshAdUsage(),
    settings: DEFAULT_SETTINGS,
  };
}

interface GameContextValue {
  // Navigation & overlays
  screen: ScreenId;
  navigate: (next: ScreenId) => void;
  goBack: () => void;
  previewWallpaperId: string | null;
  openWallpaperPreview: (wallpaperId: string) => void;
  codexWallpaperId: string | null;
  openCodexDetail: (wallpaperId: string) => void;
  closeCodexDetail: () => void;
  shareRecord: ChallengeRecord | null;
  openSharePoster: (record: ChallengeRecord) => void;
  closeSharePoster: () => void;
  adModalScene: { scene: AdSceneType; payload?: { wallpaperId?: string; difficulty?: Difficulty } } | null;
  openAdModal: (scene: AdSceneType, payload?: { wallpaperId?: string; difficulty?: Difficulty }) => void;
  closeAdModal: () => void;
  levelUpModal: LevelUpPayload | null;
  claimLevelUpModal: () => void;
  coinInfoOpen: boolean;
  setCoinInfoOpen: (v: boolean) => void;
  toasts: ToastItem[];
  showToast: (message: string, tone?: ToastItem['tone']) => void;

  // Persistent game state
  profile: PlayerProfile;
  collection: Record<string, CollectionRecord>;
  achievements: Record<string, AchievementRecord>;
  dailyTasks: DailyTaskRecord[];
  activityChests: ActivityChestRecord[];
  checkIn: CheckInState;
  pkHistory: FriendChallenge[];
  recentChallenges: ChallengeRecord[];
  adUsage: AdUsageState;
  settings: GameSettings;

  // Active challenge state
  activeSession: ActiveChallengeSession | null;
  lastResult: ChallengeRecord | null;
  selectedDifficulty: Difficulty;
  setSelectedDifficulty: (d: Difficulty) => void;
  selectedStageId: string;
  setSelectedStageId: (id: string) => void;

  // Actions
  startChallenge: (wallpaperId: string, difficulty: Difficulty, pkMatch?: FriendChallenge) => void;
  beginQuizPhase: () => void;
  submitQuizAnswer: (selectedIndex: number | null, timeSpentMs: number) => { isCorrect: boolean; correctIndex: number; newStreak: number };
  advanceQuizOrFinish: () => void;
  toggleFavorite: (wallpaperId: string) => void;
  markCollectionSeen: () => void;
  claimDailyTask: (taskId: string) => void;
  claimActivityChest: (chestId: string) => void;
  claimAchievement: (achievementId: string) => void;
  claimCheckInToday: () => { unlockedWallpaperId?: string } | null;
  claimLevelMilestone: (level: number) => void;
  createPKChallenge: (wallpaperId: string, difficulty: Difficulty, opponentIdx: number) => FriendChallenge;
  simulateFriendPKResponse: (challengeId: string) => void;
  grantAdReward: (scene: AdSceneType) => void;
  canWatchAd: (scene: AdSceneType) => { allowed: boolean; remainingScene: number; remainingTotal: number };
  updateSettings: (patch: Partial<GameSettings>) => void;
  updateNickname: (name: string) => void;
  resetAllProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [screen, setScreen] = useState<ScreenId>('home');
  const [history, setHistory] = useState<ScreenId[]>(['home']);
  const [selectedStageId, setSelectedStageId] = useState<string>('wp_01');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('normal');
  const [activeSession, setActiveSession] = useState<ActiveChallengeSession | null>(null);
  const [lastResult, setLastResult] = useState<ChallengeRecord | null>(null);
  const [previewWallpaperId, setPreviewWallpaperId] = useState<string | null>(null);
  const [codexWallpaperId, setCodexWallpaperId] = useState<string | null>(null);
  const [shareRecord, setShareRecord] = useState<ChallengeRecord | null>(null);
  const [adModalScene, setAdModalScene] = useState<{
    scene: AdSceneType;
    payload?: { wallpaperId?: string; difficulty?: Difficulty };
  } | null>(null);
  const [levelUpModal, setLevelUpModal] = useState<LevelUpPayload | null>(null);
  const [coinInfoOpen, setCoinInfoOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastSeq = useRef(0);

  // Persist whenever state changes
  useEffect(() => {
    WeChatAdapter.storageSet(STORAGE_KEY, state);
  }, [state]);

  // Sync audio & reduced motion setting
  useEffect(() => {
    AudioManager.configure({
      bgmEnabled: state.settings.bgmEnabled,
      sfxEnabled: state.settings.sfxEnabled,
    });
    if (state.settings.bgmEnabled) {
      AudioManager.startBgmIfEnabled();
    }
    const root = document.documentElement;
    if (!state.settings.animationsEnabled) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [state.settings.bgmEnabled, state.settings.sfxEnabled, state.settings.animationsEnabled]);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'info') => {
    const id = `toast_${++toastSeq.current}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const navigate = useCallback((next: ScreenId) => {
    AnimationManager.clearAll();
    AudioManager.playClick();
    setScreen(next);
    setHistory((prev) => {
      if (prev[prev.length - 1] === next) return prev;
      return [...prev.slice(-12), next];
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goBack = useCallback(() => {
    AnimationManager.clearAll();
    AudioManager.playClick();
    setHistory((prev) => {
      if (prev.length <= 1) {
        setScreen('home');
        return ['home'];
      }
      const nextHist = prev.slice(0, -1);
      const target = nextHist[nextHist.length - 1];
      // Prevent backing into observe/quiz mid-flow
      if (target === 'observe' || target === 'quiz') {
        setScreen('levels');
        return ['home', 'levels'];
      }
      setScreen(target);
      return nextHist;
    });
  }, []);

  const applyExpAndCheckLevelUp = useCallback((profile: PlayerProfile, addExp: number): {
    updated: PlayerProfile;
    leveledUp: LevelUpPayload | null;
  } => {
    const oldLevel = profile.level;
    const oldTitle = profile.title;
    const newExp = profile.exp + addExp;
    const newLevel = ProgressionSystem.getLevelFromExp(newExp);
    const newTitle = getTitleForLevel(newLevel);
    const updated: PlayerProfile = {
      ...profile,
      exp: newExp,
      level: newLevel,
      title: newTitle,
      dailyExpToday: profile.dailyExpToday + addExp,
    };
    if (newLevel > oldLevel && !profile.claimedLevelRewards.includes(newLevel)) {
      const reward = ProgressionSystem.getLevelUpReward(newLevel);
      return {
        updated,
        leveledUp: {
          oldLevel,
          newLevel,
          oldTitle,
          newTitle,
          coinReward: reward.coins,
          expCrystalCount: reward.expCrystals,
          frameReward: reward.frame,
        },
      };
    }
    return { updated, leveledUp: null };
  }, []);

  const startChallenge = useCallback(
    (wallpaperId: string, difficulty: Difficulty, pkMatch?: FriendChallenge) => {
      AnimationManager.clearAll();
      AudioManager.playClick();
      WeChatAdapter.vibrateShort(state.settings.hapticsEnabled, 'light');
      const questions = ChallengeSystem.selectQuestions(
        wallpaperId,
        pkMatch?.challengeId,
        pkMatch?.questionIds
      );
      setSelectedStageId(wallpaperId);
      setSelectedDifficulty(difficulty);
      setActiveSession({
        sessionId: `sess_${Date.now()}`,
        wallpaperId,
        difficulty,
        questions,
        currentIndex: 0,
        answers: [],
        streak: 0,
        startedAt: Date.now(),
        pkChallengeId: pkMatch?.challengeId,
      });
      setCodexWallpaperId(null);
      setScreen('observe');
    },
    [state.settings.hapticsEnabled]
  );

  const beginQuizPhase = useCallback(() => {
    setActiveSession((prev) => (prev ? { ...prev, startedAt: Date.now() } : prev));
    setScreen('quiz');
  }, []);

  const submitQuizAnswer = useCallback(
    (selectedIndex: number | null, timeSpentMs: number) => {
      if (!activeSession) {
        return { isCorrect: false, correctIndex: 0, newStreak: 0 };
      }
      const q = activeSession.questions[activeSession.currentIndex];
      const alreadyAnswered = activeSession.answers.some((a) => a.questionId === q.questionId);
      if (alreadyAnswered) {
        return { isCorrect: false, correctIndex: q.correctAnswer, newStreak: activeSession.streak };
      }
      const isCorrect = selectedIndex !== null && selectedIndex === q.correctAnswer;
      const newStreak = isCorrect ? activeSession.streak + 1 : 0;
      const record: ChallengeAnswerRecord = {
        questionId: q.questionId,
        selectedIndex,
        correctIndex: q.correctAnswer,
        isCorrect,
        timeSpentMs,
      };
      setActiveSession((prev) =>
        prev
          ? {
              ...prev,
              answers: [...prev.answers, record],
              streak: newStreak,
            }
          : null
      );
      if (isCorrect) {
        AudioManager.playCorrect(newStreak);
        WeChatAdapter.vibrateShort(state.settings.hapticsEnabled, 'light');
        ParticleManager.emit('correct', 0.5, 0.42);
      } else {
        AudioManager.playWrong();
        WeChatAdapter.vibrateShort(state.settings.hapticsEnabled, 'medium');
      }
      return { isCorrect, correctIndex: q.correctAnswer, newStreak };
    },
    [activeSession, state.settings.hapticsEnabled]
  );

  const advanceQuizOrFinish = useCallback(() => {
    if (!activeSession) return;
    if (activeSession.currentIndex + 1 < activeSession.questions.length) {
      setActiveSession((prev) => (prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : null));
      return;
    }

    // Settle complete 5-question challenge
    const durationMs = Math.max(2000, Date.now() - activeSession.startedAt);
    const settled = RewardSystem.settleChallenge({
      profile: state.profile,
      collection: state.collection,
      wallpaperId: activeSession.wallpaperId,
      difficulty: activeSession.difficulty,
      questionIds: activeSession.questions.map((q) => q.questionId),
      answers: activeSession.answers,
      durationMs,
      pkMatchId: activeSession.pkChallengeId,
    });

    setLastResult(settled);
    setState((prev) => {
      const today = getTodayKey();
      const nextCollection = { ...prev.collection };
      const existing = nextCollection[settled.wallpaperId];
      if (settled.unlockedWallpaper) {
        nextCollection[settled.wallpaperId] = {
          wallpaperId: settled.wallpaperId,
          unlockedAt: existing?.unlockedAt ?? settled.createdAt,
          isFavorite: existing?.isFavorite ?? false,
          isNew: existing ? existing.isNew : true,
          bestCorrect: Math.max(existing?.bestCorrect ?? 0, settled.correctCount),
          bestDifficulty: existing ? existing.bestDifficulty : settled.difficulty,
        };
      }

      const baseProfile: PlayerProfile = {
        ...prev.profile,
        coins: prev.profile.coins + settled.coinsGained,
        totalChallenges: prev.profile.totalChallenges + 1,
        totalCorrect: prev.profile.totalCorrect + settled.correctCount,
        perfectClears:
          prev.profile.perfectClears + (settled.correctCount === settled.totalQuestions ? 1 : 0),
        expertClears:
          prev.profile.expertClears +
          (settled.difficulty === 'expert' && settled.correctCount === settled.totalQuestions ? 1 : 0),
        hardClears:
          prev.profile.hardClears +
          ((settled.difficulty === 'hard' || settled.difficulty === 'expert') && settled.correctCount >= 4
            ? 1
            : 0),
        competitiveScore: prev.profile.competitiveScore + settled.competitiveScoreGained,
        weeklyScore: prev.profile.weeklyScore + settled.competitiveScoreGained,
        dailyRankedDate: today,
        dailyRankedCount:
          (prev.profile.dailyRankedDate === today ? prev.profile.dailyRankedCount : 0) +
          (settled.competitiveScoreGained > 0 ? 1 : 0),
        dailyResetDate: today,
        dailyChallengesToday: prev.profile.dailyChallengesToday + 1,
        dailyCorrectToday: prev.profile.dailyCorrectToday + settled.correctCount,
        dailyUnlockedToday: prev.profile.dailyUnlockedToday + (settled.isFirstUnlock ? 1 : 0),
        dailyHardToday:
          prev.profile.dailyHardToday +
          (settled.difficulty === 'hard' || settled.difficulty === 'expert' ? 1 : 0),
      };

      const { updated: leveledProfile, leveledUp } = applyExpAndCheckLevelUp(
        baseProfile,
        settled.expGained
      );
      if (leveledUp) {
        window.setTimeout(() => {
          setLevelUpModal(leveledUp);
          AudioManager.playLevelUp();
          ParticleManager.emit('levelup', 0.5, 0.45);
        }, 1200);
      }

      // Update PK match if this was a PK challenge
      const nextPkHistory = prev.pkHistory.map((m) => {
        if (m.challengeId !== activeSession.pkChallengeId) return m;
        const creatorResult = {
          correctCount: settled.correctCount,
          accuracy: settled.accuracy,
          durationMs: settled.durationMs,
        };
        return {
          ...m,
          creatorResult,
          status: 'waiting_opponent' as const,
        };
      });

      const syncedTasks = DailyTaskSystem.syncProgress(prev.dailyTasks, leveledProfile);
      const syncedAchievements = AchievementSystem.syncAchievements(
        prev.achievements,
        leveledProfile,
        nextCollection
      );

      return {
        ...prev,
        profile: leveledProfile,
        collection: nextCollection,
        dailyTasks: syncedTasks,
        achievements: syncedAchievements,
        pkHistory: nextPkHistory,
        recentChallenges: [settled, ...prev.recentChallenges].slice(0, 30),
      };
    });

    setScreen('result');
  }, [activeSession, state.profile, state.collection, applyExpAndCheckLevelUp]);

  const openWallpaperPreview = useCallback((wallpaperId: string) => {
    AudioManager.playClick();
    setPreviewWallpaperId(wallpaperId);
    setState((prev) => {
      const col = prev.collection[wallpaperId];
      if (!col || !col.isNew) return prev;
      return {
        ...prev,
        collection: {
          ...prev.collection,
          [wallpaperId]: { ...col, isNew: false },
        },
      };
    });
    setScreen('preview');
  }, []);

  const toggleFavorite = useCallback(
    (wallpaperId: string) => {
      AudioManager.playClick();
      setState((prev) => {
        const col = prev.collection[wallpaperId];
        if (!col) return prev;
        const nextFav = !col.isFavorite;
        if (nextFav) {
          ParticleManager.emit('favorite', 0.85, 0.14);
        }
        return {
          ...prev,
          collection: {
            ...prev.collection,
            [wallpaperId]: { ...col, isFavorite: nextFav },
          },
        };
      });
    },
    []
  );

  const markCollectionSeen = useCallback(() => {
    setState((prev) => {
      const hasNew = Object.values(prev.collection).some((c) => c.isNew);
      if (!hasNew) return prev;
      const next: Record<string, CollectionRecord> = {};
      Object.entries(prev.collection).forEach(([k, v]) => {
        next[k] = { ...v, isNew: false };
      });
      return { ...prev, collection: next };
    });
  }, []);

  const claimDailyTask = useCallback(
    (taskId: string) => {
      const target = state.dailyTasks.find((t) => t.taskId === taskId);
      if (!target || target.claimed || target.progress < target.target) return;
      AudioManager.playCoin();
      ParticleManager.emit('coins', 0.5, 0.5);
      setState((prev) => {
        const nextTasks = prev.dailyTasks.map((t) =>
          t.taskId === taskId ? { ...t, claimed: true } : t
        );
        const baseProfile = {
          ...prev.profile,
          coins: prev.profile.coins + target.coinReward,
        };
        const { updated, leveledUp } = applyExpAndCheckLevelUp(baseProfile, target.expReward);
        if (leveledUp) {
          setLevelUpModal(leveledUp);
          AudioManager.playLevelUp();
        }
        return { ...prev, profile: updated, dailyTasks: nextTasks };
      });
      showToast(`已领取 +${target.expReward} EXP · +${target.coinReward} 金币`, 'gold');
    },
    [state.dailyTasks, applyExpAndCheckLevelUp, showToast]
  );

  const claimActivityChest = useCallback(
    (chestId: string) => {
      const totalActivity = state.dailyTasks
        .filter((t) => t.claimed)
        .reduce((sum, t) => sum + t.activityPoints, 0);
      const chest = state.activityChests.find((c) => c.chestId === chestId);
      if (!chest || chest.claimed || totalActivity < chest.threshold) return;

      AudioManager.playUnlock();
      ParticleManager.emit('unlock', 0.5, 0.72);
      setState((prev) => {
        const nextChests = prev.activityChests.map((c) =>
          c.chestId === chestId ? { ...c, claimed: true } : c
        );
        const baseProfile = {
          ...prev.profile,
          coins: prev.profile.coins + chest.coinReward,
        };
        const { updated, leveledUp } = applyExpAndCheckLevelUp(baseProfile, chest.expReward);
        if (leveledUp) {
          setLevelUpModal(leveledUp);
          AudioManager.playLevelUp();
        }
        return { ...prev, profile: updated, activityChests: nextChests };
      });
      showToast(`开启${chest.label}！+${chest.coinReward} 金币 · +${chest.expReward} EXP`, 'gold');
    },
    [state.dailyTasks, state.activityChests, applyExpAndCheckLevelUp, showToast]
  );

  const claimAchievement = useCallback(
    (achievementId: string) => {
      const def = ACHIEVEMENT_DEFINITIONS.find((a) => a.achievementId === achievementId);
      const rec = state.achievements[achievementId];
      if (!def || !rec || !rec.unlockedAt || rec.claimed) return;

      AudioManager.playUnlock();
      ParticleManager.emit('achievement', 0.5, 0.45);
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, coins: prev.profile.coins + def.coinReward },
        achievements: {
          ...prev.achievements,
          [achievementId]: { ...rec, claimed: true },
        },
      }));
      showToast(`达成成就「${def.name}」，获得 +${def.coinReward} 金币！`, 'gold');
    },
    [state.achievements, showToast]
  );

  const claimCheckInToday = useCallback(() => {
    const today = getTodayKey();
    if (state.checkIn.lastClaimDate === today) {
      showToast('今日已完成签到，明天再来领取新奖励吧', 'info');
      return null;
    }
    const nextDay = (state.checkIn.streakDays % 7) + 1;
    const reward = CHECK_IN_REWARDS.find((r) => r.day === nextDay)!;
    let unlockedWallpaperId: string | undefined;

    AudioManager.playCoin();
    ParticleManager.emit(reward.type === 'wallpaper' ? 'unlock' : 'coins', 0.5, 0.5);

    setState((prev) => {
      const nextClaimed = nextDay === 1 ? [1] : [...prev.checkIn.claimedDays, nextDay];
      let nextProfile: PlayerProfile = {
        ...prev.profile,
        currentStreakDays: prev.profile.currentStreakDays + 1,
      };
      const nextCollection = { ...prev.collection };

      if (reward.type === 'coins') {
        nextProfile.coins += reward.amount;
      } else if (reward.type === 'exp') {
        const res = applyExpAndCheckLevelUp(nextProfile, reward.amount);
        nextProfile = res.updated;
        if (res.leveledUp) {
          setLevelUpModal(res.leveledUp);
          AudioManager.playLevelUp();
        }
      } else if (reward.type === 'fragment') {
        nextProfile.fragments += reward.amount;
      } else if (reward.type === 'frame') {
        nextProfile.avatarFrame = 'starlight';
      } else if (reward.type === 'wallpaper' && reward.wallpaperId) {
        unlockedWallpaperId = reward.wallpaperId;
        if (!nextCollection[reward.wallpaperId]) {
          nextCollection[reward.wallpaperId] = {
            wallpaperId: reward.wallpaperId,
            unlockedAt: new Date().toISOString(),
            isFavorite: true,
            isNew: true,
            bestCorrect: 5,
            bestDifficulty: 'expert',
          };
        }
      }

      return {
        ...prev,
        profile: nextProfile,
        collection: nextCollection,
        achievements: AchievementSystem.syncAchievements(prev.achievements, nextProfile, nextCollection),
        checkIn: {
          streakDays: nextDay,
          claimedDays: nextClaimed,
          lastClaimDate: today,
        },
      };
    });

    showToast(`签到成功！获得 ${reward.label}`, 'gold');
    return { unlockedWallpaperId };
  }, [state.checkIn, applyExpAndCheckLevelUp, showToast]);

  const claimLevelUpModal = useCallback(() => {
    if (!levelUpModal) return;
    const payload = levelUpModal;
    setLevelUpModal(null);
    AudioManager.playCoin();
    ParticleManager.emit('coins', 0.5, 0.55);

    setState((prev) => {
      if (prev.profile.claimedLevelRewards.includes(payload.newLevel)) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          coins: prev.profile.coins + payload.coinReward,
          avatarFrame: payload.newLevel >= 10 ? 'celestial' : prev.profile.avatarFrame,
          claimedLevelRewards: [...prev.profile.claimedLevelRewards, payload.newLevel],
        },
      };
    });
    showToast(`已领取 LV.${payload.newLevel} 升级奖励 +${payload.coinReward} 金币`, 'gold');
  }, [levelUpModal, showToast]);

  const claimLevelMilestone = useCallback(
    (level: number) => {
      const m = LEVEL_MILESTONES.find((item) => item.level === level);
      if (!m || state.profile.level < level || state.profile.claimedLevelRewards.includes(level)) return;
      AudioManager.playCoin();
      ParticleManager.emit('coins', 0.5, 0.5);
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          coins: prev.profile.coins + m.coins,
          claimedLevelRewards: [...prev.profile.claimedLevelRewards, level],
        },
      }));
      showToast(`已领取 LV.${level}「${m.title}」里程碑奖励 +${m.coins} 金币`, 'gold');
    },
    [state.profile.level, state.profile.claimedLevelRewards, showToast]
  );

  const createPKChallenge = useCallback(
    (wallpaperId: string, difficulty: Difficulty, opponentIdx: number): FriendChallenge => {
      const opp = FriendChallengeSystem.opponents[opponentIdx % FriendChallengeSystem.opponents.length];
      const challengeId = `pk_${Date.now()}`;
      const questionIds = ChallengeSystem.selectQuestions(wallpaperId, challengeId).map((q) => q.questionId);
      const challenge: FriendChallenge = {
        challengeId,
        inviteCode: `MR-${Math.floor(1000 + Math.random() * 9000)}`,
        creatorName: state.profile.nickname,
        creatorAvatar: state.profile.avatarId,
        creatorLevel: state.profile.level,
        opponentName: opp.name,
        opponentAvatar: opp.avatar,
        opponentLevel: opp.level,
        wallpaperId,
        difficulty,
        questionIds,
        status: 'waiting_creator',
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, pkHistory: [challenge, ...prev.pkHistory].slice(0, 20) }));
      return challenge;
    },
    [state.profile]
  );

  const simulateFriendPKResponse = useCallback(
    (challengeId: string) => {
      setState((prev) => {
        const nextHistory = prev.pkHistory.map((m) => {
          if (m.challengeId !== challengeId || !m.creatorResult || m.status === 'completed') return m;
          const oppRes = FriendChallengeSystem.resolveOpponentResult(m.difficulty, m.challengeId);
          const outcome = FriendChallengeSystem.determineOutcome(m.creatorResult, oppRes);
          return {
            ...m,
            opponentResult: oppRes,
            status: 'completed' as const,
            outcome,
          };
        });
        return { ...prev, pkHistory: nextHistory };
      });
      AudioManager.playUnlock();
      ParticleManager.emit('achievement', 0.5, 0.4);
      showToast('好友已完成同题应战，对决结果已揭晓！', 'success');
    },
    [showToast]
  );

  const canWatchAd = useCallback(
    (scene: AdSceneType) => {
      const usedScene = state.adUsage.sceneUsage[scene] ?? 0;
      const limitScene = AD_LIMITS[scene];
      const remainingScene = Math.max(0, limitScene - usedScene);
      const remainingTotal = Math.max(0, AD_LIMITS.maxDailyTotal - state.adUsage.totalUsedToday);
      return {
        allowed: remainingScene > 0 && remainingTotal > 0,
        remainingScene,
        remainingTotal,
      };
    },
    [state.adUsage]
  );

  const grantAdReward = useCallback(
    (scene: AdSceneType) => {
      const today = getTodayKey();
      AudioManager.playCoin();
      ParticleManager.emit('coins', 0.5, 0.5);

      setState((prev) => {
        const nextAd: AdUsageState = {
          date: today,
          totalUsedToday: prev.adUsage.totalUsedToday + 1,
          sceneUsage: {
            ...prev.adUsage.sceneUsage,
            [scene]: (prev.adUsage.sceneUsage[scene] ?? 0) + 1,
          },
        };

        let nextProfile = { ...prev.profile };
        if (scene === 'double_exp' && lastResult && !lastResult.doubledExp) {
          // Double EXP ONLY — strictly never affects competitive score (§8.2)
          const res = applyExpAndCheckLevelUp(nextProfile, lastResult.expGained);
          nextProfile = res.updated;
          if (res.leveledUp) {
            setLevelUpModal(res.leveledUp);
            AudioManager.playLevelUp();
          }
          setLastResult({ ...lastResult, doubledExp: true, expGained: lastResult.expGained * 2 });
        } else if (scene === 'daily_coins') {
          nextProfile.coins += AD_LIMITS.dailyCoinsReward;
        }
        return { ...prev, profile: nextProfile, adUsage: nextAd };
      });

      if (scene === 'fail_retry' && adModalScene?.payload?.wallpaperId && adModalScene.payload.difficulty) {
        const { wallpaperId, difficulty } = adModalScene.payload;
        setAdModalScene(null);
        showToast('已获得额外挑战机会，重新开始记忆观察！', 'gold');
        startChallenge(wallpaperId, difficulty);
        return;
      }

      if (scene === 'extra_theme') {
        const locked = Object.values(WALLPAPER_MAP).find((w) => !state.collection[w.wallpaperId]);
        setAdModalScene(null);
        showToast('已解锁一次额外主题挑战！', 'gold');
        startChallenge(locked?.wallpaperId ?? 'wp_05', 'normal');
        return;
      }

      if (scene === 'double_exp') {
        showToast('双倍经验奖励已发放！（不影响竞技积分）', 'gold');
      } else if (scene === 'daily_coins') {
        showToast(`已领取额外金币 +${AD_LIMITS.dailyCoinsReward}！`, 'gold');
      }
      setAdModalScene(null);
    },
    [lastResult, adModalScene, applyExpAndCheckLevelUp, showToast, startChallenge, state.collection]
  );

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const updateNickname = useCallback(
    (name: string) => {
      const clean = name.trim().slice(0, 12);
      if (!clean) return;
      setState((prev) => ({ ...prev, profile: { ...prev.profile, nickname: clean } }));
      showToast('旅人昵称已更新', 'success');
    },
    [showToast]
  );

  const resetAllProgress = useCallback(() => {
    WeChatAdapter.storageRemove(STORAGE_KEY);
    const fresh = loadInitialState();
    setState(fresh);
    setActiveSession(null);
    setLastResult(null);
    setScreen('home');
    setHistory(['home']);
    showToast('本地存档已重置', 'info');
  }, [showToast]);

  const value = useMemo<GameContextValue>(
    () => ({
      screen,
      navigate,
      goBack,
      previewWallpaperId,
      openWallpaperPreview,
      codexWallpaperId,
      openCodexDetail: (id) => {
        AudioManager.playClick();
        setCodexWallpaperId(id);
      },
      closeCodexDetail: () => setCodexWallpaperId(null),
      shareRecord,
      openSharePoster: (rec) => {
        AudioManager.playClick();
        setShareRecord(rec);
      },
      closeSharePoster: () => setShareRecord(null),
      adModalScene,
      openAdModal: (scene, payload) => {
        AudioManager.playClick();
        setAdModalScene({ scene, payload });
      },
      closeAdModal: () => setAdModalScene(null),
      levelUpModal,
      claimLevelUpModal,
      coinInfoOpen,
      setCoinInfoOpen,
      toasts,
      showToast,
      profile: state.profile,
      collection: state.collection,
      achievements: state.achievements,
      dailyTasks: state.dailyTasks,
      activityChests: state.activityChests,
      checkIn: state.checkIn,
      pkHistory: state.pkHistory,
      recentChallenges: state.recentChallenges,
      adUsage: state.adUsage,
      settings: state.settings,
      activeSession,
      lastResult,
      selectedDifficulty,
      setSelectedDifficulty,
      selectedStageId,
      setSelectedStageId,
      startChallenge,
      beginQuizPhase,
      submitQuizAnswer,
      advanceQuizOrFinish,
      toggleFavorite,
      markCollectionSeen,
      claimDailyTask,
      claimActivityChest,
      claimAchievement,
      claimCheckInToday,
      claimLevelMilestone,
      createPKChallenge,
      simulateFriendPKResponse,
      grantAdReward,
      canWatchAd,
      updateSettings,
      updateNickname,
      resetAllProgress,
    }),
    [
      screen,
      navigate,
      goBack,
      previewWallpaperId,
      openWallpaperPreview,
      codexWallpaperId,
      shareRecord,
      adModalScene,
      levelUpModal,
      claimLevelUpModal,
      coinInfoOpen,
      toasts,
      showToast,
      state,
      activeSession,
      lastResult,
      selectedDifficulty,
      selectedStageId,
      startChallenge,
      beginQuizPhase,
      submitQuizAnswer,
      advanceQuizOrFinish,
      toggleFavorite,
      markCollectionSeen,
      claimDailyTask,
      claimActivityChest,
      claimAchievement,
      claimCheckInToday,
      claimLevelMilestone,
      createPKChallenge,
      simulateFriendPKResponse,
      grantAdReward,
      canWatchAd,
      updateSettings,
      updateNickname,
      resetAllProgress,
    ]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
