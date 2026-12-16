import React, { useState } from 'react';
import {
  Award,
  Check,
  Edit3,
  Images,
  ListChecks,
  Lock,
  Settings,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { LEVEL_MILESTONES } from '../config/gameConfig';
import {
  ArcaneHeader,
  ExpProgress,
  FantasyButton,
  GradientButton,
  ModalPanel,
  OrnateFrame,
  PlayerAvatar,
  RuneCircleBackdrop,
} from '../components/ui';
import { ProgressionSystem } from '../systems/GameLogic';
import { useGame } from '../systems/GameStore';

export const ProfileScene: React.FC = () => {
  const {
    profile,
    collection,
    goBack,
    navigate,
    claimLevelMilestone,
    updateNickname,
  } = useGame();

  const [editOpen, setEditOpen] = useState(false);
  const [nameInput, setNameInput] = useState(profile.nickname);

  const expInfo = ProgressionSystem.getExpProgress(profile.exp);
  const unlockedCount = Object.keys(collection).length;

  return (
    <div className="flex-1 flex flex-col pb-5 anim-fade-up">
      {/* Top Bar */}
      <ArcaneHeader
        title="个人资料"
        onBack={goBack}
        rightSlot={
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="游戏设置"
            className="w-9 h-9 rounded-full bg-[#232146]/80 border border-[#C7B3F2]/35 flex items-center justify-center text-[#D8D0EC] hover:text-[#F5CE78] cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>
        }
      />

      <div className="px-3.5 pt-2 space-y-3.5">
        {/* Hero Overlapping Avatar + Ornate Profile Frame (Matches Mockup #12) */}
        <div className="relative pt-12">
          {/* Arcane Rune Circle & Star-Framed Avatar perched on top edge */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
            <RuneCircleBackdrop
              size={156}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-90"
            />
            <PlayerAvatar
              avatarId={profile.avatarId}
              frame={profile.avatarFrame}
              size="xl"
              level={profile.level}
              showStarPoints
            />
          </div>

          <OrnateFrame variant="gold" innerClassName="pt-14 pb-4 px-4 text-center space-y-2.5">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <h2 className="font-display text-[22px] font-bold text-[#FFF7DE]">
                {profile.nickname}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#4E358E]/90 to-[#342663]/90 border border-[#C6A8FF]/65 text-xs font-semibold text-[#EFE6FF]">
                「{profile.title}」
              </span>
              <button
                type="button"
                onClick={() => {
                  setNameInput(profile.nickname);
                  setEditOpen(true);
                }}
                aria-label="修改昵称"
                className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#D2C9E8] hover:text-[#F5CE78] cursor-pointer"
              >
                <Edit3 className="w-3 h-3" />
              </button>
            </div>

            <div className="text-[11px] font-num text-[#B8B4D4]">ID: {profile.playerId}</div>

            {/* Level Emblem -> EXP Progress -> Next Level */}
            <div className="flex items-center gap-2.5 pt-1">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#F7D788] to-[#9B6B20] border border-[#FFF4C8] flex items-center justify-center shadow">
                  <Sparkles className="w-3.5 h-3.5 text-[#261404]" />
                </span>
                <span className="text-[10px] font-num font-bold text-[#FFE8A3] mt-0.5">
                  LV.{String(profile.level).padStart(2, '0')}
                </span>
              </div>

              <div className="flex-1">
                <ExpProgress
                  current={expInfo.expIntoLevel}
                  max={expInfo.nextLevelExp - expInfo.currentLevelExp}
                  percent={expInfo.percent}
                />
                <div className="text-[10px] text-[#C8C3E0] mt-1">
                  {expInfo.isMax
                    ? '已达到当前版本最高等级 LV.30'
                    : `距离下一级还差 ${expInfo.expNeededForNext} EXP`}
                </div>
              </div>

              <div className="flex flex-col items-center shrink-0 opacity-80">
                <span className="w-7 h-7 rounded-lg bg-[#272448] border border-[#B59BFF]/45 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-[#B59BFF]" />
                </span>
                <span className="text-[10px] font-num text-[#B8B4D4] mt-0.5">
                  LV.{String(Math.min(30, profile.level + 1)).padStart(2, '0')}
                </span>
              </div>
            </div>
          </OrnateFrame>
        </div>

        {/* 2x2 Lifetime Stat Tiles (Matches Mockup #12) */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="realm-glass rounded-2xl px-3.5 py-3 flex items-center gap-3">
            <Target className="w-7 h-7 text-[#C4A5FF] shrink-0" />
            <div>
              <div className="text-[11px] text-[#BEB9D8]">累计挑战</div>
              <div className="font-num text-lg font-bold text-[#FFF4D6]">
                {profile.totalChallenges} <span className="text-xs font-normal text-[#C8C3E0]">次</span>
              </div>
            </div>
          </div>

          <div className="realm-glass rounded-2xl px-3.5 py-3 flex items-center gap-3">
            <ListChecks className="w-7 h-7 text-[#9AC8FF] shrink-0" />
            <div>
              <div className="text-[11px] text-[#BEB9D8]">答对题目</div>
              <div className="font-num text-lg font-bold text-[#FFF4D6]">
                {profile.totalCorrect} <span className="text-xs font-normal text-[#C8C3E0]">道</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('collection')}
            className="realm-glass rounded-2xl px-3.5 py-3 flex items-center gap-3 text-left cursor-pointer hover:border-[#F5CE78]/60 transition-colors"
          >
            <Images className="w-7 h-7 text-[#C4A5FF] shrink-0" />
            <div>
              <div className="text-[11px] text-[#BEB9D8]">收藏壁纸</div>
              <div className="font-num text-lg font-bold text-[#FFF4D6]">
                {unlockedCount} <span className="text-xs font-normal text-[#C8C3E0]">张</span>
              </div>
            </div>
          </button>

          <div className="realm-glass rounded-2xl px-3.5 py-3 flex items-center gap-3">
            <Trophy className="w-7 h-7 text-[#F5CE78] shrink-0" />
            <div>
              <div className="text-[11px] text-[#BEB9D8]">完美通关</div>
              <div className="font-num text-lg font-bold text-[#FFE8A3]">
                {profile.perfectClears} <span className="text-xs font-normal text-[#C8C3E0]">次</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Growth Road Timeline (Matches Mockup #12) */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-display font-bold text-[#F7DC98] px-1">
            <span>✦ 等级成长之路</span>
            <span className="flex-1 h-px bg-gradient-to-r from-[#F5CE78]/45 to-transparent" />
          </div>

          <OrnateFrame variant="default" innerClassName="p-3 space-y-2">
            {LEVEL_MILESTONES.map((m) => {
              const reached = profile.level >= m.level;
              const claimed = profile.claimedLevelRewards.includes(m.level);
              const isCurrentBand = reached && !claimed;

              return (
                <div
                  key={m.level}
                  className={`relative flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border ${
                    isCurrentBand
                      ? 'bg-gradient-to-r from-[#524034]/70 via-[#382F4E]/75 to-[#24213F]/80 border-[#F5CE78]/70'
                      : reached
                      ? 'bg-[#282745]/75 border-[#B9A8E8]/28'
                      : 'bg-[#191B32]/70 border-white/8'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 shrink-0 ${
                        isCurrentBand
                          ? 'bg-[#FFE498] border-[#FFF5D4] shadow-[0_0_10px_#F5CE78]'
                          : reached
                          ? 'bg-[#F5CE78] border-[#FFE8A3]'
                          : 'bg-[#262845] border-[#6A6D8C]'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#FFF6DC] truncate">
                        LV.{String(m.level).padStart(2, '0')} · {m.title}
                      </div>
                      <div className="text-[10px] text-[#BEB9D8] truncate mt-0.5">
                        {m.rewardText}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {claimed ? (
                      <span className="inline-flex items-center gap-0.5 text-[11px] text-[#65D9A1]">
                        <Check className="w-3 h-3" />
                        已达成
                      </span>
                    ) : reached ? (
                      <FantasyButton
                        size="sm"
                        variant="gold"
                        className="!min-h-[28px] !px-3 !text-[11px]"
                        onClick={() => claimLevelMilestone(m.level)}
                      >
                        领取
                      </FantasyButton>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 text-[10px] text-[#8E8CAE]">
                        <Lock className="w-3 h-3" />
                        未达成
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </OrnateFrame>
        </div>

        {/* Bottom 3 Action Buttons (Matches Mockup #12) */}
        <div className="grid grid-cols-3 gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => navigate('achievements')}
            className="realm-glass rounded-xl py-2.5 px-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FFF4DC] hover:border-[#F5CE78]/65 cursor-pointer"
          >
            <Award className="w-4 h-4 text-[#F5CE78]" />
            个人成就
          </button>
          <button
            type="button"
            onClick={() => navigate('settings')}
            className="realm-glass rounded-xl py-2.5 px-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FFF4DC] hover:border-[#F5CE78]/65 cursor-pointer"
          >
            <Settings className="w-4 h-4 text-[#C6B3FF]" />
            系统设置
          </button>
          <button
            type="button"
            onClick={() => navigate('tasks')}
            className="realm-glass rounded-xl py-2.5 px-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FFF4DC] hover:border-[#F5CE78]/65 cursor-pointer"
          >
            <ListChecks className="w-4 h-4 text-[#7BE3DC]" />
            每日任务
          </button>
        </div>

        <div className="text-center text-[10px] text-[#9A96BA] pt-1">
          忆境 MEMORY REALM · 微信小游戏 · 版本 v2.0
        </div>
      </div>

      {/* Edit Nickname Modal */}
      <ModalPanel open={editOpen} onClose={() => setEditOpen(false)} title="修改旅人昵称">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateNickname(nameInput);
            setEditOpen(false);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            maxLength={12}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="请输入新昵称（最多12字）"
            className="w-full px-4 py-2.5 rounded-xl bg-[#101124] border border-[#B59BFF]/45 text-white text-sm focus:outline-none focus:border-[#F5CE78]"
          />
          <div className="grid grid-cols-2 gap-3">
            <GradientButton variant="secondary" size="sm" onClick={() => setEditOpen(false)}>
              取消
            </GradientButton>
            <GradientButton type="submit" variant="primary" size="sm">
              保存昵称
            </GradientButton>
          </div>
        </form>
      </ModalPanel>
    </div>
  );
};
