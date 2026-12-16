import React, { useState } from 'react';
import { Award, Clock, Crown, Swords } from 'lucide-react';
import {
  ArcaneHeader,
  FantasyButton,
  PlayerAvatar,
  WingedTitle,
} from '../components/ui';
import { RankingSystem } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';

type RankTab = 'global' | 'weekly' | 'friends';

export const LeaderboardScene: React.FC = () => {
  const { profile, goBack, navigate } = useGame();
  const [tab, setTab] = useState<RankTab>('weekly');

  const { entries, userRank, percentile } = RankingSystem.getLeaderboard(tab, profile);
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  // Podium order: #2 Silver (left), #1 Gold (center elevated), #3 Bronze (right) — Matches Mockup #13
  const podiumOrder = [
    {
      entry: top3[1],
      rank: 2,
      frame: 'silver' as const,
      pedestalCls:
        'h-[112px] from-[#7E8AA3] via-[#535D75] to-[#282D42] border-[#DCE7FA]/80',
      crownCls: 'text-[#E3ECF9] drop-shadow-[0_0_10px_rgba(220,234,255,0.65)]',
      capCls: 'from-[#E2ECFC] via-[#A8B6CE] to-[#6A7690]',
    },
    {
      entry: top3[0],
      rank: 1,
      frame: 'gold' as const,
      pedestalCls:
        'h-[136px] from-[#D5A042] via-[#9C6C24] to-[#4A3214] border-[#FFE8A3]',
      crownCls: 'text-[#FFE699] drop-shadow-[0_0_14px_rgba(245,206,120,0.9)]',
      capCls: 'from-[#FFF4C4] via-[#F2C35F] to-[#B07922]',
    },
    {
      entry: top3[2],
      rank: 3,
      frame: 'bronze' as const,
      pedestalCls:
        'h-[100px] from-[#A46B49] via-[#754830] to-[#3B241C] border-[#E8AF82]/80',
      crownCls: 'text-[#F0B484] drop-shadow-[0_0_10px_rgba(232,168,116,0.65)]',
      capCls: 'from-[#F4C49B] via-[#C18156] to-[#7D4B30]',
    },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen pb-24 anim-fade-up">
      {/* Top Bar */}
      <ArcaneHeader
        title="记忆排行榜"
        onBack={goBack}
        rightSlot={
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#222340]/90 border border-[#C6B3EF]/35 text-[10px] text-[#DED8F2] whitespace-nowrap">
            <Clock className="w-3 h-3 text-[#F5CE78]" />
            周榜结算 3天12时
          </span>
        }
      />

      <div className="px-3.5 pt-1 space-y-3.5 flex-1">
        {/* Winged Golden Title */}
        <WingedTitle title="记忆排行榜" subtitle="看看谁拥有最强的记忆力" size="lg" />

        {/* 3-Tab Ornate Selector (Matches Mockup #13) */}
        <div className="grid grid-cols-3 rounded-2xl border border-[#C6B3EF]/35 bg-[#1C1D38]/85 p-1">
          {(
            [
              { id: 'global', label: '全服总榜' },
              { id: 'weekly', label: '本周榜' },
              { id: 'friends', label: '好友榜' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                tab === t.id
                  ? 'bg-gradient-to-b from-[#7E59E8] to-[#5235A8] text-[#FFF6DC] border border-[#F5CE78]/80 shadow-[0_0_16px_rgba(155,123,255,0.5)]'
                  : 'text-[#B8B4D4] hover:text-white border border-transparent'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 3D Metallic Gold / Silver / Bronze Podium (Matches Mockup #13) */}
        <div className="grid grid-cols-3 gap-2 items-end pt-3 px-0.5">
          {podiumOrder.map(({ entry, rank, frame, pedestalCls, crownCls, capCls }) => {
            if (!entry) return <div key={rank} />;
            return (
              <div key={entry.playerId} className="flex flex-col items-center text-center">
                {/* Crown + NO.X */}
                <div className="flex flex-col items-center mb-1">
                  <Crown className={`w-6 h-6 ${crownCls}`} />
                  <span className={`font-latin text-[10px] font-extrabold -mt-0.5 ${crownCls}`}>
                    NO.{rank}
                  </span>
                </div>

                {/* Angel-Winged Avatar */}
                <div className="relative z-20 -mb-2.5">
                  <PlayerAvatar
                    avatarId={entry.avatarId}
                    frame={frame}
                    size={rank === 1 ? 'lg' : 'md'}
                    showWings
                  />
                </div>

                {/* Metallic 3D Pedestal Column */}
                <div
                  className={`relative w-full ${pedestalCls} rounded-t-xl border-t-2 border-x bg-gradient-to-b flex flex-col items-center justify-end pb-2.5 px-1 shadow-[0_10px_24px_rgba(0,0,0,0.55)] overflow-hidden`}
                >
                  {/* Top bevel ledge */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 h-2.5 bg-gradient-to-b ${capCls} opacity-90`}
                  />
                  <div className="relative z-10 text-xs font-bold text-white truncate max-w-full drop-shadow">
                    {entry.nickname}
                  </div>
                  <span className="relative z-10 mt-0.5 px-2 py-0.5 rounded-full bg-black/35 border border-white/20 text-[9px] font-num text-[#FFF2CE]">
                    LV.{String(entry.level).padStart(2, '0')}
                  </span>
                  <div className="relative z-10 mt-1 inline-flex items-center gap-0.5 text-[11px] font-num font-bold text-[#FFF5D4]">
                    <Award className="w-3 h-3 text-[#FFE8A3]" />
                    <span>积分 {entry.score.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rank 4+ List (Matches Mockup #13) */}
        <div className="space-y-2">
          {rest.map((entry, idx) => {
            const rank = idx + 4;
            return (
              <div
                key={entry.playerId}
                className={`rounded-2xl px-3.5 py-2.5 border flex items-center justify-between gap-2.5 ${
                  entry.isCurrentUser
                    ? 'realm-glass-gold'
                    : 'bg-gradient-to-r from-[#272748]/85 to-[#1D1E38]/90 border-[#C4B2EA]/26'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 text-center font-num text-sm font-bold text-[#D2CCE8]">
                    {rank}
                  </span>
                  <PlayerAvatar avatarId={entry.avatarId} size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">
                      {entry.nickname}
                      {entry.isCurrentUser && (
                        <span className="ml-1.5 text-[10px] text-[#F5CE78]">（我）</span>
                      )}
                    </div>
                    <div className="text-[10px] font-num text-[#B5B0D2]">
                      LV.{String(entry.level).padStart(2, '0')}
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1 font-num text-sm font-bold text-[#FFE8A3] shrink-0">
                  <Award className="w-4 h-4 text-[#F5CE78]" />
                  <span>积分 {entry.score.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Friend PK CTA */}
        <div className="flex justify-center pt-1">
          <FantasyButton size="sm" onClick={() => navigate('pk')}>
            <Swords className="w-3.5 h-3.5 text-[#FFE8A3]" />
            发起好友记忆对决
          </FantasyButton>
        </div>
      </div>

      {/* Sticky Bottom Self Rank Bar (Matches Mockup #13) */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[404px] z-40">
        <div className="realm-glass-gold rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.75)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="text-center pr-2 border-r border-[#F5CE78]/35 shrink-0">
              <div className="font-num text-sm font-bold text-[#FFE8A3]">第 {userRank} 名</div>
              <div className="text-[9px] text-[#DFD4B8]">我的排名</div>
            </div>
            <PlayerAvatar avatarId={profile.avatarId} frame={profile.avatarFrame} size="sm" />
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">{profile.nickname}</div>
              <div className="text-[10px] font-num text-[#DFD1FF]">
                LV.{String(profile.level).padStart(2, '0')}
              </div>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="font-num text-xs font-bold text-[#FFE8A3]">
              {tab === 'global' ? '总榜积分：' : '本周积分：'}
              {(tab === 'global' ? profile.competitiveScore : profile.weeklyScore).toLocaleString()}
            </div>
            <div className="text-[10px] text-[#C8C3E0]">超越全服 {percentile}% 玩家</div>
          </div>
        </div>
      </div>
    </div>
  );
};
