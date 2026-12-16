import React, { useState } from 'react';
import { Clock, Settings, Share2, Sparkles, Swords, Trophy } from 'lucide-react';
import { DIFFICULTY_CONFIG } from '../config/gameConfig';
import { WALLPAPER_MAP, WALLPAPERS } from '../data/wallpapers';
import {
  ArcaneHeader,
  FantasyButton,
  OrnamentDivider,
  OrnateFrame,
  PlayerAvatar,
  RuneCircleBackdrop,
  WingedTitle,
} from '../components/ui';
import { WeChatAdapter } from '../platform/WeChatAdapter';
import { FriendChallengeSystem } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';
import { Difficulty } from '../types/game';

export const FriendPKScene: React.FC = () => {
  const {
    profile,
    pkHistory,
    goBack,
    navigate,
    createPKChallenge,
    startChallenge,
    simulateFriendPKResponse,
    showToast,
  } = useGame();

  const [selectedWpId, setSelectedWpId] = useState('wp_01');
  const [difficulty, setDifficulty] = useState<Difficulty>('hard');
  const [opponentIdx, setOpponentIdx] = useState(0);

  const activeMatch = pkHistory[0];
  const opp = FriendChallengeSystem.opponents[opponentIdx];
  const wp = WALLPAPER_MAP[selectedWpId] ?? WALLPAPERS[0];
  const diffCfg = DIFFICULTY_CONFIG[difficulty];

  const handleStartPK = () => {
    const challenge = createPKChallenge(selectedWpId, difficulty, opponentIdx);
    startChallenge(selectedWpId, difficulty, challenge);
  };

  const handleShareInvite = async (code: string, title: string) => {
    const res = await WeChatAdapter.shareAppMessage({
      title: `我在《忆境》发起「${title}」记忆对决，邀请码 ${code}，敢来一战吗？`,
      summary: '相同壁纸、相同观察时间与相同5道题，用记忆力一决高下！',
    });
    showToast(
      res.method === 'clipboard'
        ? `已复制挑战邀请码 ${code}，快发给好友吧！`
        : `已调起微信挑战邀请（${code}）`,
      'success'
    );
  };

  return (
    <div className="flex-1 flex flex-col pb-5 anim-fade-up">
      <ArcaneHeader
        title="好友记忆对决"
        onBack={goBack}
        rightSlot={
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="设置"
            className="w-9 h-9 rounded-full bg-[#232146]/80 border border-[#C7B3F2]/35 flex items-center justify-center text-[#D8D0EC] cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        }
      />

      <div className="px-3.5 pt-1 space-y-3.5">
        {/* Winged Title (Matches Mockup #16) */}
        <WingedTitle title="好友记忆对决" subtitle="用记忆力一决高下！" size="lg" />

        {/* Dramatic VS Duel Stage (Matches Mockup #16) */}
        <div className="relative py-3 px-1 overflow-hidden rounded-2xl">
          {/* Split Violet / Cyan Battle Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 22% 48%, rgba(155, 108, 255, 0.34) 0%, transparent 52%), radial-gradient(circle at 78% 48%, rgba(94, 217, 209, 0.28) 0%, transparent 52%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-3 items-center text-center gap-1">
            {/* Player A */}
            <div className="flex flex-col items-center anim-slide-left">
              <div className="relative">
                <RuneCircleBackdrop
                  size={126}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-65"
                />
                <PlayerAvatar
                  avatarId={profile.avatarId}
                  frame="gold"
                  size="lg"
                  level={profile.level}
                  showStarPoints
                />
              </div>
              <div className="mt-3 text-sm font-bold text-[#FFF4DC] truncate max-w-full">
                {profile.nickname}
              </div>
              <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#1C324A]/85 border border-[#7CE5DF]/65 text-[10px] text-[#9CF2EC]">
                我 (PLAYER)
              </span>
            </div>

            {/* Winged Golden Lightning VS */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute w-20 h-20 rounded-full bg-radial from-[#F5CE78]/35 via-[#9B7BFF]/20 to-transparent blur-sm"
                />
                <span className="relative font-latin italic text-[46px] font-black realm-gold-text drop-shadow-[0_0_22px_rgba(245,206,120,0.8)] leading-none">
                  VS
                </span>
              </div>
            </div>

            {/* Opponent */}
            <div className="flex flex-col items-center anim-slide-right">
              <div className="relative">
                <RuneCircleBackdrop
                  size={126}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-65"
                />
                <PlayerAvatar
                  avatarId={opp.avatar}
                  frame="silver"
                  size="lg"
                  level={opp.level}
                  showStarPoints
                />
              </div>
              <div className="mt-3 text-sm font-bold text-[#FFF4DC] truncate max-w-full">
                {opp.name}
              </div>
              <button
                type="button"
                onClick={() =>
                  setOpponentIdx((i) => (i + 1) % FriendChallengeSystem.opponents.length)
                }
                className="mt-1 px-2.5 py-0.5 rounded-full bg-[#3A314A]/85 border border-[#F5CE78]/65 text-[10px] text-[#FFE8A3] cursor-pointer hover:brightness-110"
              >
                好友 · 换对手
              </button>
            </div>
          </div>
        </div>

        {/* Ornate Rules & Setup Card (Matches Mockup #16) */}
        <OrnateFrame variant="gold" innerClassName="px-3.5 py-3 space-y-2.5">
          <OrnamentDivider label="本场对决规则" className="!text-xs" />

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="block text-[10px] text-[#B8B4D4] mb-1">挑战壁纸</label>
              <select
                value={selectedWpId}
                onChange={(e) => setSelectedWpId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-xl bg-[#13142B] border border-[#C6B3EF]/35 text-xs text-white focus:outline-none focus:border-[#F5CE78]"
              >
                {WALLPAPERS.slice(0, 12).map((w) => (
                  <option key={w.wallpaperId} value={w.wallpaperId}>
                    {w.title}（{w.rarity}）
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-[#B8B4D4] mb-1">对决难度</label>
              <div className="grid grid-cols-4 gap-1">
                {(['easy', 'normal', 'hard', 'expert'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer transition-all ${
                      difficulty === d
                        ? 'bg-[#7A52E8] border-[#F5CE78] text-white'
                        : 'bg-[#15162E] border-white/12 text-[#B8B4D4]'
                    }`}
                  >
                    {DIFFICULTY_CONFIG[d].shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-[#D8D3EE] space-y-0.5 pt-1 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span>观察时间：{diffCfg.observeSeconds} 秒</span>
              <span>题目数量：5 道</span>
            </div>
            <p className="text-[10px] text-[#B8B4D4]">
              双方使用相同题目和规则，用时越短、答对越多得分越高
            </p>
          </div>
        </OrnateFrame>

        {/* Active Pending Match Banner */}
        {activeMatch && activeMatch.status === 'waiting_opponent' && activeMatch.creatorResult && (
          <OrnateFrame variant="default" innerClassName="px-3.5 py-2.5 text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFF4DC]">
              <Clock className="w-4 h-4 text-[#F5CE78]" />
              等待 {activeMatch.opponentName} 应战…
            </div>
            <p className="text-[11px] text-[#C8C3E0]">
              你的成绩：{activeMatch.creatorResult.correctCount}/5 题（用时{' '}
              {(activeMatch.creatorResult.durationMs / 1000).toFixed(1)} 秒）· 邀请码{' '}
              <span className="font-num text-[#FFE8A3]">{activeMatch.inviteCode}</span>
            </p>
            <div className="flex justify-center">
              <FantasyButton
                size="sm"
                variant="gold"
                onClick={() => simulateFriendPKResponse(activeMatch.challengeId)}
              >
                <Sparkles className="w-3.5 h-3.5" />
                模拟好友完成应战
              </FantasyButton>
            </div>
          </OrnateFrame>
        )}

        {/* Dual Action Buttons (Matches Mockup #16) */}
        <div className="grid grid-cols-2 gap-2.5 px-1">
          <FantasyButton size="md" fullWidth shimmer onClick={handleStartPK}>
            <Swords className="w-4 h-4 text-[#FFE8A3]" />
            <span>发起对决</span>
          </FantasyButton>
          <FantasyButton
            size="md"
            variant="slate"
            fullWidth
            onClick={() => handleShareInvite(activeMatch?.inviteCode ?? 'MR-2026', wp.title)}
          >
            <Share2 className="w-4 h-4 text-[#DFD1FF]" />
            <span>分享挑战邀请</span>
          </FantasyButton>
        </div>

        {/* Recent PK History Table (Matches Mockup #16) */}
        <div className="realm-glass rounded-2xl p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#F7DC98] inline-flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#F5CE78]" />
              最近 PK 记录
            </span>
            <span className="text-[10px] font-num text-[#B8B4D4]">共 {pkHistory.length} 场</span>
          </div>

          <div className="space-y-1.5">
            {pkHistory.map((m) => {
              const badge =
                m.status !== 'completed'
                  ? { label: '待', cls: 'text-[#7CE5DF] border-[#7CE5DF]/60 bg-[#1B3A42]' }
                  : m.outcome === 'win'
                  ? { label: '胜', cls: 'text-[#FFE8A3] border-[#F5CE78] bg-[#574122]' }
                  : m.outcome === 'lose'
                  ? { label: '负', cls: 'text-[#B8B4D4] border-white/25 bg-[#25263F]' }
                  : { label: '平', cls: 'text-[#DFD1FF] border-[#B59BFF]/70 bg-[#3B2E66]' };

              return (
                <div
                  key={m.challengeId}
                  className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs ${
                    m.outcome === 'win'
                      ? 'bg-gradient-to-r from-[#4B3B2E]/80 to-[#2E273D]/85 border-[#F5CE78]/65'
                      : 'bg-[#1D1E38]/80 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 flex-1 min-w-0">
                    <span className="font-medium text-[#FFF4DC] truncate">{m.creatorName}</span>
                    <span className="font-num font-bold text-[#FFE8A3] shrink-0">
                      {m.creatorResult ? m.creatorResult.correctCount : '-'} :{' '}
                      {m.opponentResult ? m.opponentResult.correctCount : '?'}
                    </span>
                    <span className="font-medium text-[#E2DCF5] truncate">{m.opponentName}</span>
                  </div>
                  <span
                    className={`w-6 h-6 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 ${badge.cls}`}
                  >
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
