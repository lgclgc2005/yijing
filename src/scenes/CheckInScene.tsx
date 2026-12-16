import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Coins,
  Crown,
  Flame,
  Frame,
  Lock,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import { CHECK_IN_REWARDS } from '../config/gameConfig';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import {
  ArcaneHeader,
  FantasyButton,
  OrnateFrame,
  WingedTitle,
} from '../components/ui';
import { getTodayKey } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';

export const CheckInScene: React.FC = () => {
  const { checkIn, claimCheckInToday, goBack, openWallpaperPreview } = useGame();
  const [justClaimedDay, setJustClaimedDay] = useState<number | null>(null);

  const today = getTodayKey();
  const alreadyClaimedToday = checkIn.lastClaimDate === today;
  const activeDay = alreadyClaimedToday ? checkIn.streakDays : (checkIn.streakDays % 7) + 1;

  const handleClaim = () => {
    const res = claimCheckInToday();
    if (res) {
      setJustClaimedDay(activeDay);
      if (res.unlockedWallpaperId) {
        window.setTimeout(() => {
          openWallpaperPreview(res.unlockedWallpaperId!);
        }, 1200);
      }
    }
  };

  const renderIcon = (type: string) => {
    switch (type) {
      case 'coins':
        return <Coins className="w-8 h-8 text-[#F5CE78] drop-shadow-[0_0_10px_rgba(242,198,109,0.55)]" />;
      case 'exp':
        return <Sparkles className="w-8 h-8 text-[#C59EFF] drop-shadow-[0_0_10px_rgba(155,123,255,0.65)]" />;
      case 'fragment':
        return <Puzzle className="w-8 h-8 text-[#7BE3DC] drop-shadow-[0_0_10px_rgba(94,217,209,0.55)]" />;
      case 'frame':
        return <Frame className="w-8 h-8 text-[#E4C9FF] drop-shadow-[0_0_10px_rgba(196,164,255,0.6)]" />;
      default:
        return <Crown className="w-8 h-8 text-[#F5CE78]" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between pb-5 anim-fade-up">
      <ArcaneHeader
        title=""
        onBack={goBack}
        rightSlot={
          <span className="w-9 h-9 rounded-full bg-[#232146]/80 border border-[#C7B3F2]/35 flex items-center justify-center text-[#FFE8A3]">
            <Calendar className="w-4 h-4" />
          </span>
        }
      />

      <div className="px-3.5 pt-0.5 space-y-3.5 flex-1 flex flex-col justify-between">
        {/* Winged Title (Matches Mockup #17) */}
        <WingedTitle
          title="每日签到"
          english="DAILY REWARDS"
          subtitle="每天一点惊喜，收藏更多美好。"
          size="lg"
        />

        {/* Streak Banner with 7 Glowing Star Nodes (Matches Mockup #17) */}
        <OrnateFrame variant="gold" innerClassName="px-4 py-3 text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 font-display text-xl font-bold text-[#FFF6DC]">
            <Flame className="w-5 h-5 fill-[#F5CE78] text-[#F5CE78]" />
            <span>连续签到</span>
            <span className="font-num text-[#FFE8A3] text-2xl">{checkIn.streakDays}</span>
            <span>天</span>
          </div>
          <p className="text-[11px] text-[#D2CCE8]">坚持探索，领取更多专属奖励。</p>

          {/* 7-day starlight track */}
          <div className="flex items-center justify-center pt-1">
            {[1, 2, 3, 4, 5, 6, 7].map((d, idx) => {
              const claimed = checkIn.claimedDays.includes(d);
              const isTodayTarget = !alreadyClaimedToday && d === activeDay;
              return (
                <React.Fragment key={d}>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] border transition-all ${
                      claimed
                        ? 'bg-gradient-to-br from-[#FFF2BF] to-[#D49735] border-[#FFF7D6] text-[#2B1704] shadow-[0_0_12px_rgba(245,206,120,0.75)]'
                        : isTodayTarget
                        ? 'bg-[#6F48D8] border-[#F5CE78] text-[#FFF4CE] shadow-[0_0_12px_rgba(155,123,255,0.85)]'
                        : 'bg-[#1C1E36] border-white/22 text-[#8C89AB]'
                    }`}
                  >
                    ✦
                  </span>
                  {idx < 6 && (
                    <span
                      className={`h-[2px] w-4 ${
                        claimed ? 'bg-[#F5CE78]' : 'bg-white/15'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </OrnateFrame>

        {/* 4-Column Days 1-4 + Days 5-6 & Double-Wide Day 7 Ultimate Card (Matches Mockup #17) */}
        <div className="grid grid-cols-4 gap-2">
          {CHECK_IN_REWARDS.slice(0, 6).map((r) => {
            const claimed = checkIn.claimedDays.includes(r.day);
            const isCurrent = !alreadyClaimedToday && r.day === activeDay;
            const flipped = justClaimedDay === r.day;

            return (
              <div
                key={r.day}
                onClick={isCurrent ? handleClaim : undefined}
                className={`relative rounded-2xl px-1.5 pt-2 pb-2.5 border text-center flex flex-col items-center justify-between gap-1.5 transition-all ${
                  flipped ? 'anim-badge-flip' : ''
                } ${
                  isCurrent
                    ? 'bg-gradient-to-b from-[#493280]/92 to-[#251D4A]/95 border-[#F5CE78] ring-1 ring-[#FFE8A3] shadow-[0_0_20px_rgba(164,122,255,0.5)] cursor-pointer'
                    : claimed
                    ? 'bg-[#22243E]/80 border-[#C6B3EF]/25 opacity-85'
                    : 'bg-[#1C1E36]/80 border-white/12 opacity-80'
                }`}
              >
                <span
                  className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#FCE199] to-[#D99F3D] text-[#281604]'
                      : 'bg-[#2A2C4A] text-[#D4CEE8]'
                  }`}
                >
                  第{r.day}天
                </span>

                <div className="my-0.5">{renderIcon(r.type)}</div>

                <div className="text-[10px] font-bold text-[#FFF6DC] leading-tight line-clamp-2">
                  {r.label}
                </div>

                <div className="text-[9px]">
                  {claimed ? (
                    <span className="inline-flex items-center gap-0.5 text-[#F5CE78]">
                      <Check className="w-2.5 h-2.5" />
                      已领取
                    </span>
                  ) : isCurrent ? (
                    <span className="px-2 py-0.5 rounded-full bg-[#7A52E8] border border-[#F5CE78]/80 text-[#FFF4DC] font-semibold">
                      领取奖励
                    </span>
                  ) : (
                    <Lock className="w-3 h-3 text-[#8E8CAE] mx-auto" />
                  )}
                </div>
              </div>
            );
          })}

          {/* Day 7 Ultimate Wallpaper Card spanning columns 3-4 */}
          {(() => {
            const day7 = CHECK_IN_REWARDS[6];
            const claimed7 = checkIn.claimedDays.includes(7);
            const isCurrent7 = !alreadyClaimedToday && activeDay === 7;
            return (
              <div
                onClick={isCurrent7 ? handleClaim : undefined}
                className={`col-span-2 relative rounded-2xl p-2 border-[1.5px] flex flex-col items-center justify-between gap-1.5 bg-gradient-to-b from-[#4F4035]/90 via-[#2E2740]/92 to-[#1E1C34]/95 border-[#F5CE78] shadow-[0_0_22px_rgba(242,198,109,0.28)] ${
                  isCurrent7 ? 'cursor-pointer anim-ssr-glow' : ''
                }`}
              >
                <span className="-mt-3.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FCE199] via-[#E8B452] to-[#C28629] text-[9px] font-bold text-[#281604] inline-flex items-center gap-0.5 shadow">
                  <Crown className="w-2.5 h-2.5" />
                  第 7 天 · 终极奖励
                </span>

                <div className="w-full h-[64px] rounded-xl overflow-hidden border border-[#F5CE78]/75">
                  <WallpaperCanvas wallpaperId="wp_21" width={260} height={140} />
                </div>

                <div className="text-[10px] font-bold text-[#FFE8A3] truncate max-w-full">
                  {claimed7 ? '✓ 已解锁「星夜花园」' : day7.label}
                </div>
              </div>
            );
          })()}
        </div>

        {/* 7-Day Explorer Showcase Strip (Matches Mockup #17) */}
        <div className="realm-glass rounded-2xl p-2.5 flex items-center gap-3">
          <div className="w-20 h-12 rounded-xl overflow-hidden border border-[#F5CE78]/65 shrink-0">
            <WallpaperCanvas wallpaperId="wp_21" width={180} height={108} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#FFF4DC]">七日探索者</div>
            <div className="text-[10px] text-[#C8C3E0] mt-0.5">
              连续完成七日签到，免费解锁限定 SSR 壁纸「星夜花园」
            </div>
          </div>
        </div>

        {/* Bottom Primary CTA */}
        <div className="space-y-1.5 px-3 pt-1">
          <FantasyButton
            size="lg"
            fullWidth
            shimmer={!alreadyClaimedToday}
            disabled={alreadyClaimedToday}
            onClick={handleClaim}
          >
            {alreadyClaimedToday ? '今日已签到 · 明天再来领取' : '立即签到领取'}
          </FantasyButton>
          <div className="text-center text-[10px] text-[#9E9ABC]">每日签到奖励每日刷新</div>
        </div>
      </div>
    </div>
  );
};
