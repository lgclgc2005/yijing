export type Rarity = 'N' | 'R' | 'SR' | 'SSR';

export type Difficulty = 'easy' | 'normal' | 'hard' | 'expert';

export type WallpaperCategory =
  | '奇幻世界'
  | '萌宠动物'
  | '国风艺术'
  | '未来科技'
  | '动漫世界'
  | '自然风景'
  | '治愈生活'
  | '摄影艺术';

export type QuestionType =
  | '数量记忆'
  | '颜色记忆'
  | '物品识别'
  | '有无判断'
  | '位置识别'
  | '动作记忆'
  | '物体关系'
  | '细节辨认';

export type ScreenId =
  | 'home'
  | 'levels'
  | 'observe'
  | 'quiz'
  | 'result'
  | 'preview'
  | 'collection'
  | 'profile'
  | 'achievements'
  | 'leaderboard'
  | 'pk'
  | 'tasks'
  | 'checkin'
  | 'settings';

export interface PlayerProfile {
  playerId: string;
  nickname: string;
  avatarId: string;
  avatarFrame: 'default' | 'celestial' | 'starlight' | 'legend';
  level: number;
  exp: number;
  coins: number;
  fragments: number;
  title: string;
  createdAt: string;
  claimedLevelRewards: number[];
  totalChallenges: number;
  totalCorrect: number;
  perfectClears: number;
  expertClears: number;
  hardClears: number;
  currentStreakDays: number;
  lastActiveDate: string;
  competitiveScore: number;
  weeklyScore: number;
  dailyRankedCount: number;
  dailyRankedDate: string;
  dailyChallengesToday: number;
  dailyExpToday: number;
  dailyCorrectToday: number;
  dailyUnlockedToday: number;
  dailyHardToday: number;
  dailyResetDate: string;
}

export interface Wallpaper {
  wallpaperId: string;
  stageNumber: number;
  title: string;
  englishTitle: string;
  category: WallpaperCategory;
  rarity: Rarity;
  description: string;
  subtitle: string;
  featuredOnMap?: boolean;
  mapPosition?: { x: number; y: number };
  exclusiveSource?: 'checkin7';
  collectCountDisplay: string;
  unlockHint: string;
}

export interface Question {
  questionId: string;
  wallpaperId: string;
  type: QuestionType;
  questionText: string;
  options: [string, string, string, string];
  correctAnswer: number; // 0..3
  difficulty: Difficulty;
  reviewStatus: 'approved';
}

export interface ChallengeAnswerRecord {
  questionId: string;
  selectedIndex: number | null; // null when timed out
  correctIndex: number;
  isCorrect: boolean;
  timeSpentMs: number;
}

export interface ChallengeRecord {
  recordId: string;
  playerId: string;
  wallpaperId: string;
  difficulty: Difficulty;
  questionIds: string[];
  answers: ChallengeAnswerRecord[];
  correctCount: number;
  totalQuestions: number;
  accuracy: number; // 0..100
  competitiveScoreGained: number;
  expGained: number;
  coinsGained: number;
  durationMs: number;
  unlockedWallpaper: boolean;
  isFirstUnlock: boolean;
  isNewBest: boolean;
  doubledExp?: boolean;
  pkMatchId?: string;
  createdAt: string;
}

export interface CollectionRecord {
  wallpaperId: string;
  unlockedAt: string;
  isFavorite: boolean;
  isNew: boolean;
  bestCorrect: number;
  bestDifficulty: Difficulty;
}

export interface DailyTaskRecord {
  taskId: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  expReward: number;
  coinReward: number;
  activityPoints: number;
  badgeReward?: string;
  claimed: boolean;
}

export interface ActivityChestRecord {
  chestId: string;
  threshold: number;
  label: string;
  coinReward: number;
  expReward: number;
  claimed: boolean;
}

export interface AchievementDefinition {
  achievementId: string;
  category: 'memory' | 'collection' | 'persistence';
  name: string;
  description: string;
  target: number;
  coinReward: number;
  icon: string;
}

export interface AchievementRecord {
  achievementId: string;
  progress: number;
  unlockedAt: string | null;
  claimed: boolean;
}

export interface CheckInState {
  streakDays: number; // 0..7
  claimedDays: number[]; // [1, 2, ...]
  lastClaimDate: string | null;
}

export interface FriendChallenge {
  challengeId: string;
  inviteCode: string;
  creatorName: string;
  creatorAvatar: string;
  creatorLevel: number;
  opponentName: string;
  opponentAvatar: string;
  opponentLevel: number;
  wallpaperId: string;
  difficulty: Difficulty;
  questionIds: string[];
  creatorResult?: {
    correctCount: number;
    accuracy: number;
    durationMs: number;
  };
  opponentResult?: {
    correctCount: number;
    accuracy: number;
    durationMs: number;
  };
  status: 'waiting_creator' | 'waiting_opponent' | 'completed';
  outcome?: 'win' | 'lose' | 'draw';
  createdAt: string;
}

export type AdSceneType =
  | 'fail_retry'
  | 'double_exp'
  | 'daily_coins'
  | 'extra_theme';

export type AdState =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'playing'
  | 'completed'
  | 'failed'
  | 'closed_early'
  | 'reward_pending'
  | 'reward_granted';

export interface AdUsageState {
  date: string;
  totalUsedToday: number;
  sceneUsage: Record<AdSceneType, number>;
}

export interface GameSettings {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  remindersEnabled: boolean;
  lowPerformanceMode: boolean;
}

export interface LevelUpPayload {
  oldLevel: number;
  newLevel: number;
  oldTitle: string;
  newTitle: string;
  coinReward: number;
  expCrystalCount: number;
  frameReward?: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'gold' | 'error';
}

export interface ActiveChallengeSession {
  sessionId: string;
  wallpaperId: string;
  difficulty: Difficulty;
  questions: Question[];
  currentIndex: number;
  answers: ChallengeAnswerRecord[];
  streak: number;
  startedAt: number;
  pkChallengeId?: string;
}
