import { AchievementDefinition, Difficulty, Rarity } from '../types/game';

export interface DifficultyConfig {
  id: Difficulty;
  label: string;
  shortLabel: string;
  observeSeconds: number;
  questionSeconds: number;
  unlockRequirement: number;
  scoreMultiplier: number;
  color: string;
  bgClass: string;
  order: number;
}

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
  easy: {
    id: 'easy',
    label: '简单模式',
    shortLabel: '简单',
    observeSeconds: 20,
    questionSeconds: 12,
    unlockRequirement: 2,
    scoreMultiplier: 1.0,
    color: '#65D9A1',
    bgClass: 'from-emerald-600/35 to-emerald-900/50 border-emerald-400/45',
    order: 1,
  },
  normal: {
    id: 'normal',
    label: '普通模式',
    shortLabel: '普通',
    observeSeconds: 15,
    questionSeconds: 10,
    unlockRequirement: 3,
    scoreMultiplier: 1.2,
    color: '#5ED9D1',
    bgClass: 'from-sky-600/35 to-sky-900/50 border-sky-400/45',
    order: 2,
  },
  hard: {
    id: 'hard',
    label: '困难模式',
    shortLabel: '困难',
    observeSeconds: 10,
    questionSeconds: 10,
    unlockRequirement: 4,
    scoreMultiplier: 1.5,
    color: '#9B7BFF',
    bgClass: 'from-violet-600/40 to-indigo-950/60 border-[#9B7BFF]/65',
    order: 3,
  },
  expert: {
    id: 'expert',
    label: '专家模式',
    shortLabel: '专家',
    observeSeconds: 5,
    questionSeconds: 8,
    unlockRequirement: 5,
    scoreMultiplier: 2.0,
    color: '#F2C66D',
    bgClass: 'from-rose-600/35 to-amber-900/45 border-amber-400/60',
    order: 4,
  },
};

export interface RarityConfig {
  id: Rarity;
  label: string;
  fullLabel: string;
  minDifficulty: Difficulty;
  requiredCorrect: number;
  color: string;
  borderClass: string;
  badgeBg: string;
  firstUnlockBonusCoins: number;
  firstUnlockBonusExp: number;
}

export const RARITY_CONFIG: Record<Rarity, RarityConfig> = {
  N: {
    id: 'N',
    label: '普通',
    fullLabel: 'N 普通',
    minDifficulty: 'easy',
    requiredCorrect: 2,
    color: '#C8CDD8',
    borderClass: 'border-slate-300/35',
    badgeBg: 'bg-slate-600/80 text-slate-100',
    firstUnlockBonusCoins: 20,
    firstUnlockBonusExp: 10,
  },
  R: {
    id: 'R',
    label: '稀有',
    fullLabel: 'R 稀有',
    minDifficulty: 'normal',
    requiredCorrect: 3,
    color: '#5AAEFF',
    borderClass: 'border-sky-400/50',
    badgeBg: 'bg-sky-600/85 text-sky-50',
    firstUnlockBonusCoins: 35,
    firstUnlockBonusExp: 15,
  },
  SR: {
    id: 'SR',
    label: '史诗',
    fullLabel: 'SR 史诗',
    minDifficulty: 'hard',
    requiredCorrect: 4,
    color: '#B47CFF',
    borderClass: 'border-[#9B7BFF]/65',
    badgeBg: 'bg-violet-600/85 text-violet-50',
    firstUnlockBonusCoins: 50,
    firstUnlockBonusExp: 25,
  },
  SSR: {
    id: 'SSR',
    label: '传说',
    fullLabel: 'SSR 传说',
    minDifficulty: 'expert',
    requiredCorrect: 5,
    color: '#F2C66D',
    borderClass: 'border-[#F2C66D]/75',
    badgeBg: 'bg-gradient-to-r from-amber-500/90 to-yellow-600/90 text-[#1A1305]',
    firstUnlockBonusCoins: 100,
    firstUnlockBonusExp: 40,
  },
};

export const EXP_RULES = {
  completeChallenge: 10,
  perCorrectAnswer: 5,
  perfectClearBonus: 20,
  firstDailyBonus: 10,
  baseCoinsPerChallenge: 10,
  coinsPerCorrectAnswer: 8,
  perfectCoinsBonus: 20,
  dailyRankedLimit: 10,
};

// Exact Lv1-Lv10 from Chapter 6.1, progressive curve for Lv11-Lv30
export const LEVEL_EXP_TABLE: number[] = [
  0,      // Lv1
  100,    // Lv2
  250,    // Lv3
  450,    // Lv4
  700,    // Lv5
  1000,   // Lv6
  1400,   // Lv7
  1900,   // Lv8
  2500,   // Lv9
  3200,   // Lv10
  4000,   // Lv11
  4900,   // Lv12
  5900,   // Lv13
  7000,   // Lv14
  8200,   // Lv15
  9500,   // Lv16
  10900,  // Lv17
  12400,  // Lv18
  14000,  // Lv19
  15700,  // Lv20
  17500,  // Lv21
  19400,  // Lv22
  21400,  // Lv23
  23500,  // Lv24
  25700,  // Lv25
  28000,  // Lv26
  30400,  // Lv27
  32900,  // Lv28
  35500,  // Lv29
  38500,  // Lv30
];

export const MAX_LEVEL = 30;

export interface LevelMilestone {
  level: number;
  title: string;
  rewardText: string;
  coins: number;
  specialReward?: string;
}

export const LEVEL_MILESTONES: LevelMilestone[] = [
  { level: 1, title: '记忆旅人', rewardText: '启程礼包 · 100金币', coins: 100 },
  { level: 5, title: '初心探索者', rewardText: '专属头像框 · 500金币', coins: 500, specialReward: '专属头像框' },
  { level: 8, title: '记忆探索者', rewardText: '特殊称号 · SSR壁纸碎片', coins: 300, specialReward: 'SSR壁纸碎片' },
  { level: 10, title: '视觉达人', rewardText: '进阶头像框 · 1000金币', coins: 1000, specialReward: '进阶头像框' },
  { level: 15, title: '记忆大师', rewardText: '稀有壁纸奖励 · 1200金币', coins: 1200, specialReward: '极光雪原徽章' },
  { level: 20, title: '梦境收藏家', rewardText: '特殊称号 · 2000金币', coins: 2000, specialReward: '星辰称号' },
  { level: 30, title: '传奇守护者', rewardText: '绝版动态头像框 · 传说礼盒', coins: 5000, specialReward: '绝版动态头像框' },
];

export function getTitleForLevel(level: number): string {
  let current = '记忆旅人';
  for (const m of LEVEL_MILESTONES) {
    if (level >= m.level) {
      current = m.title;
    }
  }
  return current;
}

export interface CheckInRewardConfig {
  day: number;
  label: string;
  type: 'coins' | 'exp' | 'fragment' | 'frame' | 'wallpaper';
  amount: number;
  wallpaperId?: string;
  subtitle: string;
}

export const CHECK_IN_REWARDS: CheckInRewardConfig[] = [
  { day: 1, label: '金币 ×50', type: 'coins', amount: 50, subtitle: '基础补给' },
  { day: 2, label: '经验 ×30', type: 'exp', amount: 30, subtitle: '成长加速' },
  { day: 3, label: '金币 ×100', type: 'coins', amount: 100, subtitle: '进阶补给' },
  { day: 4, label: '壁纸碎片 ×1', type: 'fragment', amount: 1, subtitle: '稀有碎片' },
  { day: 5, label: '金币 ×150', type: 'coins', amount: 150, subtitle: '丰厚金币' },
  { day: 6, label: '限定头像框 ×1', type: 'frame', amount: 1, subtitle: '星辉边框' },
  { day: 7, label: '限定壁纸「星夜花园」', type: 'wallpaper', amount: 1, wallpaperId: 'wp_21', subtitle: '七日终极收藏' },
];

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  // 记忆挑战
  { achievementId: 'ach_first_unlock', category: 'memory', name: '初次解锁', description: '首次解锁一张高清壁纸', target: 1, coinReward: 200, icon: 'star' },
  { achievementId: 'ach_sharp_eye', category: 'memory', name: '火眼金睛', description: '累计答对 100 道记忆题目', target: 100, coinReward: 300, icon: 'eye' },
  { achievementId: 'ach_memory_master', category: 'memory', name: '记忆达人', description: '完成 10 次完美通关（5/5）', target: 10, coinReward: 500, icon: 'sparkles' },
  { achievementId: 'ach_speed_observer', category: 'memory', name: '极速观察', description: '在专家模式中成功通关 1 次', target: 1, coinReward: 800, icon: 'zap' },
  // 收藏成就
  { achievementId: 'ach_col_5', category: 'collection', name: '初级收藏家', description: '累计收藏 5 张壁纸', target: 5, coinReward: 200, icon: 'book' },
  { achievementId: 'ach_col_12', category: 'collection', name: '壁纸收藏家', description: '累计收藏 12 张壁纸', target: 12, coinReward: 500, icon: 'image' },
  { achievementId: 'ach_col_20', category: 'collection', name: '收藏大师', description: '累计收藏全部 20 张关卡壁纸', target: 20, coinReward: 900, icon: 'crown' },
  { achievementId: 'ach_col_ssr', category: 'collection', name: '传奇收藏家', description: '累计获得 3 张 SSR 传说壁纸', target: 3, coinReward: 1000, icon: 'gem' },
  // 持续参与
  { achievementId: 'ach_streak_3', category: 'persistence', name: '每日坚持', description: '连续挑战或签到 3 天', target: 3, coinReward: 300, icon: 'calendar' },
  { achievementId: 'ach_streak_7', category: 'persistence', name: '连续挑战', description: '连续探索忆境 7 天', target: 7, coinReward: 500, icon: 'flame' },
  { achievementId: 'ach_100_runs', category: 'persistence', name: '百次挑战', description: '累计完成 100 次记忆挑战', target: 100, coinReward: 600, icon: 'compass' },
];

export const AD_LIMITS = {
  maxDailyTotal: 8,
  fail_retry: 3,
  double_exp: 5,
  daily_coins: 3,
  extra_theme: 2,
  dailyCoinsReward: 80,
};

export const QUESTION_COUNT_PER_CHALLENGE = 5;
