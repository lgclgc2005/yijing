import {
  ACHIEVEMENT_DEFINITIONS,
  DIFFICULTY_CONFIG,
  EXP_RULES,
  getTitleForLevel,
  LEVEL_EXP_TABLE,
  MAX_LEVEL,
  QUESTION_COUNT_PER_CHALLENGE,
  RARITY_CONFIG,
} from '../config/gameConfig';
import { QUESTION_BY_ID, QUESTIONS_BY_WALLPAPER } from '../data/questions';
import { WALLPAPER_MAP } from '../data/wallpapers';
import {
  AchievementRecord,
  ActivityChestRecord,
  ChallengeAnswerRecord,
  ChallengeRecord,
  CollectionRecord,
  DailyTaskRecord,
  Difficulty,
  FriendChallenge,
  PlayerProfile,
  Question,
} from '../types/game';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Deterministic seeded shuffle (used so Friend PK shares exact same 5 questions)
function seededRandom(seedStr: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const ChallengeSystem = {
  selectQuestions(wallpaperId: string, seed?: string, forcedIds?: string[]): Question[] {
    if (forcedIds && forcedIds.length > 0) {
      const mapped = forcedIds.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
      if (mapped.length === QUESTION_COUNT_PER_CHALLENGE) return mapped;
    }
    const pool = [...(QUESTIONS_BY_WALLPAPER[wallpaperId] || [])];
    const rand = seed ? seededRandom(seed) : Math.random;
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, QUESTION_COUNT_PER_CHALLENGE);
  },

  canUnlockWallpaper(wallpaperId: string, difficulty: Difficulty, correctCount: number): boolean {
    const wp = WALLPAPER_MAP[wallpaperId];
    if (!wp) return false;
    const rarityCfg = RARITY_CONFIG[wp.rarity];
    const currentDiffOrder = DIFFICULTY_CONFIG[difficulty].order;
    const minDiffOrder = DIFFICULTY_CONFIG[rarityCfg.minDifficulty].order;
    return currentDiffOrder >= minDiffOrder && correctCount >= rarityCfg.requiredCorrect;
  },

  meetsDifficultyPass(difficulty: Difficulty, correctCount: number): boolean {
    return correctCount >= DIFFICULTY_CONFIG[difficulty].unlockRequirement;
  },

  getUnlockRequirementText(wallpaperId: string): string {
    const wp = WALLPAPER_MAP[wallpaperId];
    if (!wp) return '';
    const rarityCfg = RARITY_CONFIG[wp.rarity];
    const diffLabel = DIFFICULTY_CONFIG[rarityCfg.minDifficulty].shortLabel;
    return `${diffLabel}模式及以上答对 ${rarityCfg.requiredCorrect} 题即可永久解锁高清壁纸`;
  },
};

export const ProgressionSystem = {
  getLevelFromExp(exp: number): number {
    let lv = 1;
    for (let i = 0; i < LEVEL_EXP_TABLE.length; i++) {
      if (exp >= LEVEL_EXP_TABLE[i]) {
        lv = i + 1;
      } else {
        break;
      }
    }
    return Math.min(lv, MAX_LEVEL);
  },

  getExpProgress(exp: number): {
    level: number;
    currentLevelExp: number;
    nextLevelExp: number;
    expIntoLevel: number;
    expNeededForNext: number;
    percent: number;
    isMax: boolean;
  } {
    const level = this.getLevelFromExp(exp);
    const currentThreshold = LEVEL_EXP_TABLE[level - 1] ?? 0;
    const isMax = level >= MAX_LEVEL;
    const nextThreshold = isMax ? currentThreshold : LEVEL_EXP_TABLE[level] ?? currentThreshold + 1000;
    const expIntoLevel = Math.max(0, exp - currentThreshold);
    const span = Math.max(1, nextThreshold - currentThreshold);
    const expNeededForNext = isMax ? 0 : Math.max(0, nextThreshold - exp);
    const percent = isMax ? 100 : Math.min(100, Math.round((expIntoLevel / span) * 100));
    return {
      level,
      currentLevelExp: currentThreshold,
      nextLevelExp: nextThreshold,
      expIntoLevel,
      expNeededForNext,
      percent,
      isMax,
    };
  },

  getLevelUpReward(newLevel: number): { coins: number; expCrystals: number; frame?: string } {
    const coins = 80 + newLevel * 20;
    const expCrystals = newLevel % 5 === 0 ? 2 : 1;
    const frame =
      newLevel === 5
        ? '专属星光头像框'
        : newLevel === 10
        ? '进阶星辉头像框'
        : newLevel === 30
        ? '绝版传奇动态头像框'
        : undefined;
    return { coins, expCrystals, frame };
  },
};

export const RewardSystem = {
  calculateCompetitiveScore(correctCount: number, difficulty: Difficulty): number {
    const c = correctCount;
    const p = c / QUESTION_COUNT_PER_CHALLENGE;
    const f = c === QUESTION_COUNT_PER_CHALLENGE ? 1 : 0;
    const d = DIFFICULTY_CONFIG[difficulty].scoreMultiplier;
    return Math.round((100 * c + 20 * p + 30 * f) * d);
  },

  settleChallenge(params: {
    profile: PlayerProfile;
    collection: Record<string, CollectionRecord>;
    wallpaperId: string;
    difficulty: Difficulty;
    questionIds: string[];
    answers: ChallengeAnswerRecord[];
    durationMs: number;
    pkMatchId?: string;
  }): ChallengeRecord {
    const { profile, collection, wallpaperId, difficulty, questionIds, answers, durationMs, pkMatchId } = params;
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const totalQuestions = questionIds.length || QUESTION_COUNT_PER_CHALLENGE;
    const accuracy = Math.round((correctCount / totalQuestions) * 100);
    const isPerfect = correctCount === totalQuestions;
    const today = getTodayKey();
    const isFirstToday = profile.dailyResetDate !== today || profile.dailyChallengesToday === 0;

    const existingCol = collection[wallpaperId];
    const meetsUnlock = ChallengeSystem.canUnlockWallpaper(wallpaperId, difficulty, correctCount);
    const isFirstUnlock = meetsUnlock && !existingCol;
    const isNewBest = existingCol ? correctCount > existingCol.bestCorrect : correctCount > 0;

    const wp = WALLPAPER_MAP[wallpaperId];
    const rarityCfg = wp ? RARITY_CONFIG[wp.rarity] : RARITY_CONFIG.N;

    let expGained =
      EXP_RULES.completeChallenge +
      correctCount * EXP_RULES.perCorrectAnswer +
      (isPerfect ? EXP_RULES.perfectClearBonus : 0) +
      (isFirstToday ? EXP_RULES.firstDailyBonus : 0) +
      (isFirstUnlock ? rarityCfg.firstUnlockBonusExp : 0);

    let coinsGained =
      EXP_RULES.baseCoinsPerChallenge +
      correctCount * EXP_RULES.coinsPerCorrectAnswer +
      (isPerfect ? EXP_RULES.perfectCoinsBonus : 0) +
      (isFirstUnlock ? rarityCfg.firstUnlockBonusCoins : 0);

    // Ensure minimum encouragement reward even on 0/5
    expGained = Math.max(10, expGained);
    coinsGained = Math.max(10, coinsGained);

    const rankedUsedToday = profile.dailyRankedDate === today ? profile.dailyRankedCount : 0;
    const competitiveScoreGained =
      rankedUsedToday < EXP_RULES.dailyRankedLimit
        ? this.calculateCompetitiveScore(correctCount, difficulty)
        : 0;

    return {
      recordId: `rec_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      playerId: profile.playerId,
      wallpaperId,
      difficulty,
      questionIds,
      answers,
      correctCount,
      totalQuestions,
      accuracy,
      competitiveScoreGained,
      expGained,
      coinsGained,
      durationMs,
      unlockedWallpaper: meetsUnlock,
      isFirstUnlock,
      isNewBest,
      pkMatchId,
      createdAt: new Date().toISOString(),
    };
  },
};

export const DailyTaskSystem = {
  createFreshTasks(): DailyTaskRecord[] {
    return [
      {
        taskId: 'dt_play_1',
        title: '完成 1 次记忆挑战',
        description: '任意难度完成 1 局记忆问答',
        target: 1,
        progress: 0,
        expReward: 20,
        coinReward: 20,
        activityPoints: 20,
        claimed: false,
      },
      {
        taskId: 'dt_play_3',
        title: '完成 3 次记忆挑战',
        description: '持续磨炼瞬间观察与记忆力',
        target: 3,
        progress: 0,
        expReward: 35,
        coinReward: 40,
        activityPoints: 20,
        claimed: false,
      },
      {
        taskId: 'dt_correct_10',
        title: '累计答对 10 道题',
        description: '在记忆问答中累计答对 10 题',
        target: 10,
        progress: 0,
        expReward: 30,
        coinReward: 30,
        activityPoints: 20,
        claimed: false,
      },
      {
        taskId: 'dt_unlock_1',
        title: '解锁 1 张新壁纸',
        description: '达成壁纸解锁条件加入收藏馆',
        target: 1,
        progress: 0,
        expReward: 40,
        coinReward: 50,
        activityPoints: 20,
        claimed: false,
      },
      {
        taskId: 'dt_hard_1',
        title: '完成 1 次困难模式挑战',
        description: '选择困难或专家难度完成挑战',
        target: 1,
        progress: 0,
        expReward: 50,
        coinReward: 60,
        activityPoints: 20,
        badgeReward: '高阶挑战勋章',
        claimed: false,
      },
    ];
  },

  createFreshChests(): ActivityChestRecord[] {
    return [
      { chestId: 'chest_30', threshold: 30, label: '金币补给', coinReward: 60, expReward: 15, claimed: false },
      { chestId: 'chest_60', threshold: 60, label: '经验水晶', coinReward: 100, expReward: 45, claimed: false },
      { chestId: 'chest_100', threshold: 100, label: '收藏宝箱', coinReward: 180, expReward: 80, claimed: false },
    ];
  },

  syncProgress(tasks: DailyTaskRecord[], profile: PlayerProfile): DailyTaskRecord[] {
    return tasks.map((t) => {
      let progress = t.progress;
      if (t.taskId === 'dt_play_1' || t.taskId === 'dt_play_3') {
        progress = Math.min(t.target, profile.dailyChallengesToday);
      } else if (t.taskId === 'dt_correct_10') {
        progress = Math.min(t.target, profile.dailyCorrectToday);
      } else if (t.taskId === 'dt_unlock_1') {
        progress = Math.min(t.target, profile.dailyUnlockedToday);
      } else if (t.taskId === 'dt_hard_1') {
        progress = Math.min(t.target, profile.dailyHardToday);
      }
      return { ...t, progress };
    });
  },
};

export const AchievementSystem = {
  syncAchievements(
    existing: Record<string, AchievementRecord>,
    profile: PlayerProfile,
    collection: Record<string, CollectionRecord>
  ): Record<string, AchievementRecord> {
    const unlockedList = Object.values(collection);
    const totalUnlocked = unlockedList.length;
    const ssrCount = unlockedList.filter((c) => WALLPAPER_MAP[c.wallpaperId]?.rarity === 'SSR').length;
    const now = new Date().toISOString();

    const next: Record<string, AchievementRecord> = {};
    for (const def of ACHIEVEMENT_DEFINITIONS) {
      const prev = existing[def.achievementId] ?? {
        achievementId: def.achievementId,
        progress: 0,
        unlockedAt: null,
        claimed: false,
      };
      let val = 0;
      switch (def.achievementId) {
        case 'ach_first_unlock':
          val = totalUnlocked;
          break;
        case 'ach_sharp_eye':
          val = profile.totalCorrect;
          break;
        case 'ach_memory_master':
          val = profile.perfectClears;
          break;
        case 'ach_speed_observer':
          val = profile.expertClears;
          break;
        case 'ach_col_5':
        case 'ach_col_12':
        case 'ach_col_20':
          val = totalUnlocked;
          break;
        case 'ach_col_ssr':
          val = ssrCount;
          break;
        case 'ach_streak_3':
        case 'ach_streak_7':
          val = profile.currentStreakDays;
          break;
        case 'ach_100_runs':
          val = profile.totalChallenges;
          break;
      }
      const clamped = Math.min(def.target, val);
      const unlockedAt = clamped >= def.target ? prev.unlockedAt ?? now : null;
      next[def.achievementId] = {
        ...prev,
        progress: clamped,
        unlockedAt,
      };
    }
    return next;
  },
};

export interface LeaderboardEntry {
  playerId: string;
  nickname: string;
  avatarId: string;
  level: number;
  score: number;
  isCurrentUser?: boolean;
}

const SIMULATED_PLAYERS: Array<{
  playerId: string;
  nickname: string;
  avatarId: string;
  level: number;
  globalScore: number;
  weeklyScore: number;
  isFriend: boolean;
}> = [
  { playerId: 'npc_1', nickname: '星河旅者', avatarId: 'av_knight', level: 28, globalScore: 18420, weeklyScore: 4280, isFriend: false },
  { playerId: 'npc_2', nickname: '月下精灵', avatarId: 'av_elf', level: 25, globalScore: 16240, weeklyScore: 3860, isFriend: true },
  { playerId: 'npc_3', nickname: '梦境收藏家', avatarId: 'av_mage', level: 23, globalScore: 14880, weeklyScore: 3420, isFriend: true },
  { playerId: 'npc_4', nickname: '极光行者', avatarId: 'av_aurora', level: 21, globalScore: 12940, weeklyScore: 2940, isFriend: false },
  { playerId: 'npc_5', nickname: '云端漫步', avatarId: 'av_cloud', level: 20, globalScore: 11850, weeklyScore: 2520, isFriend: true },
  { playerId: 'npc_6', nickname: '记忆之风', avatarId: 'av_wind', level: 19, globalScore: 10420, weeklyScore: 2180, isFriend: false },
  { playerId: 'npc_7', nickname: '北极星', avatarId: 'av_star', level: 18, globalScore: 9110, weeklyScore: 1840, isFriend: true },
  { playerId: 'npc_8', nickname: '星尘画师', avatarId: 'av_artist', level: 14, globalScore: 6820, weeklyScore: 1420, isFriend: true },
  { playerId: 'npc_9', nickname: '绯樱听雨', avatarId: 'av_sakura', level: 11, globalScore: 4260, weeklyScore: 980, isFriend: false },
  { playerId: 'npc_10', nickname: '森之萤火', avatarId: 'av_fairy', level: 7, globalScore: 2150, weeklyScore: 540, isFriend: true },
];

export const RankingSystem = {
  getLeaderboard(tab: 'global' | 'weekly' | 'friends', profile: PlayerProfile): {
    entries: LeaderboardEntry[];
    userRank: number;
    percentile: number;
  } {
    const filtered = tab === 'friends' ? SIMULATED_PLAYERS.filter((p) => p.isFriend) : SIMULATED_PLAYERS;
    const mapped: LeaderboardEntry[] = filtered.map((p) => ({
      playerId: p.playerId,
      nickname: p.nickname,
      avatarId: p.avatarId,
      level: p.level,
      score: tab === 'global' ? p.globalScore : p.weeklyScore,
    }));

    const userScore = tab === 'global' ? profile.competitiveScore : profile.weeklyScore;
    mapped.push({
      playerId: profile.playerId,
      nickname: profile.nickname,
      avatarId: profile.avatarId,
      level: profile.level,
      score: userScore,
      isCurrentUser: true,
    });

    mapped.sort((a, b) => b.score - a.score);
    const idx = mapped.findIndex((e) => e.isCurrentUser);
    const userRank = idx >= 0 ? idx + 1 : mapped.length;
    const percentile = Math.min(99, Math.max(12, Math.round(((mapped.length - userRank + 1) / mapped.length) * 100)));

    return { entries: mapped, userRank, percentile };
  },
};

export const FriendChallengeSystem = {
  opponents: [
    { name: '月下精灵', avatar: 'av_elf', level: 10 },
    { name: '梦境收藏家', avatar: 'av_mage', level: 12 },
    { name: '云端漫步', avatar: 'av_cloud', level: 8 },
    { name: '北极星', avatar: 'av_star', level: 15 },
  ],

  createInitialHistory(profile: PlayerProfile): FriendChallenge[] {
    return [
      {
        challengeId: 'pk_hist_1',
        inviteCode: 'MR-8842',
        creatorName: profile.nickname,
        creatorAvatar: profile.avatarId,
        creatorLevel: profile.level,
        opponentName: '梦境收藏家',
        opponentAvatar: 'av_mage',
        opponentLevel: 12,
        wallpaperId: 'wp_01',
        difficulty: 'hard',
        questionIds: ChallengeSystem.selectQuestions('wp_01', 'pk_hist_1').map((q) => q.questionId),
        creatorResult: { correctCount: 5, accuracy: 100, durationMs: 18400 },
        opponentResult: { correctCount: 3, accuracy: 60, durationMs: 24100 },
        status: 'completed',
        outcome: 'win',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        challengeId: 'pk_hist_2',
        inviteCode: 'MR-7621',
        creatorName: profile.nickname,
        creatorAvatar: profile.avatarId,
        creatorLevel: profile.level,
        opponentName: '月下精灵',
        opponentAvatar: 'av_elf',
        opponentLevel: 10,
        wallpaperId: 'wp_02',
        difficulty: 'normal',
        questionIds: ChallengeSystem.selectQuestions('wp_02', 'pk_hist_2').map((q) => q.questionId),
        creatorResult: { correctCount: 3, accuracy: 60, durationMs: 21200 },
        opponentResult: { correctCount: 3, accuracy: 60, durationMs: 21200 },
        status: 'completed',
        outcome: 'draw',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      },
    ];
  },

  resolveOpponentResult(difficulty: Difficulty, seed: string): { correctCount: number; accuracy: number; durationMs: number } {
    const rand = seededRandom(seed);
    const r = rand();
    let correctCount = 3;
    if (difficulty === 'easy') correctCount = r > 0.45 ? 4 : 3;
    else if (difficulty === 'normal') correctCount = r > 0.65 ? 5 : r > 0.3 ? 4 : 3;
    else if (difficulty === 'hard') correctCount = r > 0.72 ? 5 : r > 0.35 ? 4 : 2;
    else correctCount = r > 0.75 ? 5 : r > 0.4 ? 4 : 3;
    const durationMs = Math.round(14000 + rand() * 19000);
    return {
      correctCount,
      accuracy: Math.round((correctCount / QUESTION_COUNT_PER_CHALLENGE) * 100),
      durationMs,
    };
  },

  determineOutcome(
    creator: { correctCount: number; durationMs: number },
    opponent: { correctCount: number; durationMs: number }
  ): 'win' | 'lose' | 'draw' {
    if (creator.correctCount > opponent.correctCount) return 'win';
    if (creator.correctCount < opponent.correctCount) return 'lose';
    if (Math.abs(creator.durationMs - opponent.durationMs) < 500) return 'draw';
    return creator.durationMs < opponent.durationMs ? 'win' : 'lose';
  },
};

export function createInitialProfile(): PlayerProfile {
  const today = getTodayKey();
  return {
    playerId: 'MR20261216',
    nickname: '星空旅人',
    avatarId: 'av_traveler',
    avatarFrame: 'default',
    level: 1,
    exp: 60, // 40 EXP away from Lv.2 so first completed challenge showcases Level Up!
    coins: 280,
    fragments: 1,
    title: getTitleForLevel(1),
    createdAt: new Date().toISOString(),
    claimedLevelRewards: [1],
    totalChallenges: 2,
    totalCorrect: 8,
    perfectClears: 0,
    expertClears: 0,
    hardClears: 0,
    currentStreakDays: 1,
    lastActiveDate: today,
    competitiveScore: 620,
    weeklyScore: 620,
    dailyRankedCount: 0,
    dailyRankedDate: today,
    dailyChallengesToday: 0,
    dailyExpToday: 0,
    dailyCorrectToday: 0,
    dailyUnlockedToday: 0,
    dailyHardToday: 0,
    dailyResetDate: today,
  };
}

export function createInitialCollection(): Record<string, CollectionRecord> {
  const now = new Date().toISOString();
  return {
    wp_09: {
      wallpaperId: 'wp_09',
      unlockedAt: now,
      isFavorite: true,
      isNew: false,
      bestCorrect: 4,
      bestDifficulty: 'easy',
    },
    wp_10: {
      wallpaperId: 'wp_10',
      unlockedAt: now,
      isFavorite: false,
      isNew: false,
      bestCorrect: 4,
      bestDifficulty: 'easy',
    },
  };
}
