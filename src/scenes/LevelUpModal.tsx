import React from 'react';
import { ArrowRight, Coins, Crown, Gem } from 'lucide-react';
import {
  FantasyButton,
  ModalPanel,
  OrnamentDivider,
  OrnateFrame,
  RuneCircleBackdrop,
  WingedTitle,
} from '../components/ui';
import { useGame } from '../systems/GameStore';

export const LevelUpModal: React.FC = () => {
  const { levelUpModal, claimLevelUpModal } = useGame();

  if (!levelUpModal) return null;

  // Matches Mockup #19 ("等级提升！ · LV.08 -> LV.09")
  return (
    <ModalPanel open goldBorder maxWidthClass="max-w-[396px]">
      <div className="relative text-center space-y-4 py-1 overflow-hidden">
        <WingedTitle title="等级提升！" subtitle="你的记忆力又进步了！" size="lg" />

        {/* Radiant Level Transition with Arcane Rune Circle */}
        <div className="relative py-3 flex flex-col items-center justify-center">
          <RuneCircleBackdrop
            size={210}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80"
          />
          <div className="relative z-10 inline-flex items-center gap-2 text-sm font-num text-[#DFD1FF] mb-1">
            <span>LV.{String(levelUpModal.oldLevel).padStart(2, '0')}</span>
            <ArrowRight className="w-4 h-4 text-[#F5CE78]" />
            <span className="text-[#FFE8A3] font-bold">
              LV.{String(levelUpModal.newLevel).padStart(2, '0')}
            </span>
          </div>
          <div className="relative z-10 font-latin text-[54px] font-black realm-gold-purple-text leading-none drop-shadow-[0_0_28px_rgba(245,206,120,0.65)] anim-badge-flip">
            LV.{String(levelUpModal.newLevel).padStart(2, '0')}
          </div>
        </div>

        {/* Title Upgrade Ornate Panel */}
        <OrnateFrame variant="purple" innerClassName="px-3 py-3 space-y-2">
          <OrnamentDivider label="称号升级" className="!text-xs" />
          <div className="flex items-center justify-center gap-2.5 text-xs">
            <div>
              <div className="text-[10px] text-[#B8B4D4]">原称号</div>
              <div className="text-[#DFD8F2] font-semibold mt-0.5">
                「{levelUpModal.oldTitle}」
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#F5CE78] shrink-0" />
            <div className="px-3 py-1.5 rounded-xl bg-gradient-to-b from-[#4C3D2E]/85 to-[#2A2236]/90 border border-[#F5CE78]/80 shadow-[0_0_16px_rgba(242,198,109,0.28)]">
              <div className="text-[10px] text-[#FFE8A3]">新称号</div>
              <div className="font-bold text-[#FFF6DC] mt-0.5">「{levelUpModal.newTitle}」</div>
            </div>
          </div>
        </OrnateFrame>

        {/* Level Exclusive Rewards */}
        <div className="space-y-2">
          <OrnamentDivider label="升级专属奖励" className="!text-xs" />
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[#222340]/90 border border-[#C4B2EA]/28 p-2.5 flex flex-col items-center gap-1">
              <Coins className="w-7 h-7 text-[#F5CE78]" />
              <div className="font-num text-[11px] font-bold text-[#FFF4DC]">
                金币 ×{levelUpModal.coinReward}
              </div>
            </div>
            <div className="rounded-xl bg-[#222340]/90 border border-[#C4B2EA]/28 p-2.5 flex flex-col items-center gap-1">
              <Gem className="w-7 h-7 text-[#C59EFF]" />
              <div className="font-num text-[11px] font-bold text-[#FFF4DC]">
                经验水晶 ×{levelUpModal.expCrystalCount}
              </div>
            </div>
            <div className="relative rounded-xl bg-gradient-to-b from-[#4D3D2E]/85 to-[#282138]/90 border border-[#F5CE78]/85 p-2.5 flex flex-col items-center gap-1 shadow-[0_0_16px_rgba(242,198,109,0.25)]">
              <span className="absolute -top-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FCE199] to-[#D49735] text-[8px] font-bold text-[#281604]">
                限定
              </span>
              <Crown className="w-7 h-7 text-[#FFE8A3]" />
              <div className="text-[11px] font-bold text-[#FFE8A3] truncate max-w-full">
                {levelUpModal.frameReward ?? '专属头像框'}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 px-2 pt-1">
          <FantasyButton size="lg" fullWidth shimmer onClick={claimLevelUpModal}>
            领取升级奖励
          </FantasyButton>
          <div className="text-[11px] text-[#C4C0DB]">继续探索记忆世界</div>
        </div>
      </div>
    </ModalPanel>
  );
};
