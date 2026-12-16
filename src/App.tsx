import React from 'react';
import { CalendarCheck, Coins, ListChecks, PlayCircle, Sparkles } from 'lucide-react';
import { ParticleLayer } from './components/ParticleLayer';
import {
  BottomNav,
  GradientButton,
  ModalPanel,
  ToastStack,
} from './components/ui';
import { AchievementScene } from './scenes/AchievementScene';
import { ChallengeResultScene } from './scenes/ChallengeResultScene';
import { CheckInScene } from './scenes/CheckInScene';
import { CodexDetailModal } from './scenes/CodexDetailModal';
import { CollectionScene } from './scenes/CollectionScene';
import { DailyTaskScene } from './scenes/DailyTaskScene';
import { FriendPKScene } from './scenes/FriendPKScene';
import { HomeScene } from './scenes/HomeScene';
import { LeaderboardScene } from './scenes/LeaderboardScene';
import { LevelSelectScene } from './scenes/LevelSelectScene';
import { LevelUpModal } from './scenes/LevelUpModal';
import { ObservationScene } from './scenes/ObservationScene';
import { ProfileScene } from './scenes/ProfileScene';
import { QuizScene } from './scenes/QuizScene';
import { RewardedAdModal } from './scenes/RewardedAdModal';
import { SettingsScene } from './scenes/SettingsScene';
import { SharePosterModal } from './scenes/SharePosterModal';
import { WallpaperPreviewScene } from './scenes/WallpaperPreviewScene';
import { GameProvider, useGame } from './systems/GameStore';

// Screens that show the 5-tab WeChat Mini Game bottom navigation bar (matches the 19 mockups)
const TAB_NAV_SCREENS = new Set(['home', 'collection']);

const CoinGuideModal: React.FC = () => {
  const { coinInfoOpen, setCoinInfoOpen, navigate, openAdModal, canWatchAd } = useGame();
  const adCoins = canWatchAd('daily_coins');

  return (
    <ModalPanel
      open={coinInfoOpen}
      onClose={() => setCoinInfoOpen(false)}
      title="金币获取说明"
      goldBorder
    >
      <div className="space-y-3 text-sm text-white/90">
        <p className="text-xs text-[#C4C0DB] leading-relaxed">
          金币是《忆境》中的成长与收藏货币，与竞技排名积分完全隔离，保证排行榜公平竞技。
        </p>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#1A1B34]/85 border border-white/10">
            <span className="inline-flex items-center gap-2 text-xs">
              <Sparkles className="w-4 h-4 text-[#B592FF]" />
              完成记忆挑战与首次解锁壁纸
            </span>
            <span className="font-num text-xs text-[#F5D280]">+10 ~ +170</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#1A1B34]/85 border border-white/10">
            <span className="inline-flex items-center gap-2 text-xs">
              <ListChecks className="w-4 h-4 text-[#5ED9D1]" />
              每日记忆任务与活跃度宝箱
            </span>
            <button
              type="button"
              onClick={() => {
                setCoinInfoOpen(false);
                navigate('tasks');
              }}
              className="text-xs text-[#F5D280] underline cursor-pointer"
            >
              前往领取
            </button>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#1A1B34]/85 border border-white/10">
            <span className="inline-flex items-center gap-2 text-xs">
              <CalendarCheck className="w-4 h-4 text-[#65D9A1]" />
              每日签到连续奖励
            </span>
            <button
              type="button"
              onClick={() => {
                setCoinInfoOpen(false);
                navigate('checkin');
              }}
              className="text-xs text-[#F5D280] underline cursor-pointer"
            >
              去签到
            </button>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#1A1B34]/85 border border-white/10">
            <span className="inline-flex items-center gap-2 text-xs">
              <PlayCircle className="w-4 h-4 text-[#F5D280]" />
              观看激励视频领取额外金币
            </span>
            <button
              type="button"
              disabled={!adCoins.allowed}
              onClick={() => {
                setCoinInfoOpen(false);
                openAdModal('daily_coins');
              }}
              className="text-xs text-[#F5D280] underline cursor-pointer disabled:opacity-45"
            >
              {adCoins.allowed ? '去领取' : '今日已满'}
            </button>
          </div>
        </div>
        <div className="pt-2">
          <GradientButton fullWidth onClick={() => setCoinInfoOpen(false)}>
            <Coins className="w-4 h-4 text-[#FFE8A3]" />
            知道了
          </GradientButton>
        </div>
      </div>
    </ModalPanel>
  );
};

const RealmShell: React.FC = () => {
  const { screen, navigate, collection, settings, toasts } = useGame();

  const showBottomNav = TAB_NAV_SCREENS.has(screen);
  const hasNewCollection = Object.values(collection).some((c) => c.isNew);

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeScene />;
      case 'levels':
        return <LevelSelectScene />;
      case 'observe':
        return <ObservationScene />;
      case 'quiz':
        return <QuizScene />;
      case 'result':
        return <ChallengeResultScene />;
      case 'preview':
        return <WallpaperPreviewScene />;
      case 'collection':
        return <CollectionScene />;
      case 'profile':
        return <ProfileScene />;
      case 'achievements':
        return <AchievementScene />;
      case 'leaderboard':
        return <LeaderboardScene />;
      case 'pk':
        return <FriendPKScene />;
      case 'tasks':
        return <DailyTaskScene />;
      case 'checkin':
        return <CheckInScene />;
      case 'settings':
        return <SettingsScene />;
      default:
        return <HomeScene />;
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#080914] text-white flex justify-center overflow-x-hidden">
      {/* Subtle outer desktop cosmic backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(114, 78, 212, 0.24) 0%, rgba(16, 17, 34, 0.96) 58%, #070812 100%)',
        }}
      />

      {/* Global Stardust & Celebration Particle Canvas */}
      <ParticleLayer
        enabled={settings.animationsEnabled}
        lowPerformance={settings.lowPerformanceMode}
      />

      {/* Centered 9:16 WeChat Mini Game Portrait Stage (edge-to-edge on mobile, crisp 430px stage on desktop) */}
      <div className="relative z-10 w-full max-w-[430px] min-h-screen flex flex-col realm-stage-bg sm:border-x sm:border-[#B69BFF]/18 sm:shadow-[0_0_95px_rgba(98,66,214,0.32)]">
        {/* Faint diagonal celestial starlight beam overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 65% 24% at 80% 10%, rgba(176, 140, 255, 0.14) 0%, transparent 72%), radial-gradient(ellipse 55% 22% at 18% 72%, rgba(242, 198, 109, 0.07) 0%, transparent 72%)',
          }}
        />

        <main className="relative z-10 flex-1 flex flex-col min-w-0 w-full">
          {renderScreen()}
        </main>

        {showBottomNav && (
          <BottomNav
            active={screen}
            onNavigate={navigate}
            hasNewCollection={hasNewCollection}
          />
        )}
      </div>

      {/* Global Modals & Toasts */}
      <CodexDetailModal />
      <LevelUpModal />
      <RewardedAdModal />
      <SharePosterModal />
      <CoinGuideModal />
      <ToastStack toasts={toasts} />
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <RealmShell />
    </GameProvider>
  );
}
