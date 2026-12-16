import React, { useEffect, useState } from 'react';
import { Download, QrCode, Share2 } from 'lucide-react';
import { DIFFICULTY_CONFIG, RARITY_CONFIG } from '../config/gameConfig';
import { renderWallpaperToCanvas } from '../data/wallpaperArt';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import {
  FantasyButton,
  ModalPanel,
  OrnamentDivider,
  OrnateFrame,
  PlayerAvatar,
  WingedTitle,
} from '../components/ui';
import { WeChatAdapter } from '../platform/WeChatAdapter';
import { useGame } from '../systems/GameStore';

export const SharePosterModal: React.FC = () => {
  const { shareRecord, closeSharePoster, profile, showToast } = useGame();
  const [displayCorrect, setDisplayCorrect] = useState(0);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!shareRecord) return;
    setDisplayCorrect(0);
    let cur = 0;
    const t = window.setInterval(() => {
      cur++;
      setDisplayCorrect(Math.min(cur, shareRecord.correctCount));
      if (cur >= shareRecord.correctCount) window.clearInterval(t);
    }, 110);
    return () => window.clearInterval(t);
  }, [shareRecord]);

  if (!shareRecord) return null;

  const wallpaper = WALLPAPER_MAP[shareRecord.wallpaperId];
  if (!wallpaper) return null;

  const diffCfg = DIFFICULTY_CONFIG[shareRecord.difficulty];
  const rarityCfg = RARITY_CONFIG[wallpaper.rarity];
  const isPerfect = shareRecord.correctCount === shareRecord.totalQuestions;
  const honorName = isPerfect
    ? shareRecord.difficulty === 'expert'
      ? '火眼金睛'
      : '完美记忆'
    : '记忆探索者';

  const handleSavePoster = async () => {
    setExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1320;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const bg = ctx.createLinearGradient(0, 0, 0, 1320);
      bg.addColorStop(0, '#141529');
      bg.addColorStop(0.5, '#1F1D3A');
      bg.addColorStop(1, '#10111C');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 900, 1320);

      ctx.fillStyle = '#F2C66D';
      ctx.font = 'bold 58px "Noto Serif SC", serif';
      ctx.textAlign = 'center';
      ctx.fillText('忆境 MEMORY REALM', 450, 108);
      ctx.fillStyle = '#C8C3E0';
      ctx.font = '24px "Noto Sans SC", sans-serif';
      ctx.fillText('记住每一个细节，收藏每一片美好。', 450, 152);

      ctx.strokeStyle = 'rgba(242, 198, 109, 0.65)';
      ctx.lineWidth = 3;
      ctx.fillStyle = 'rgba(34, 34, 62, 0.9)';
      ctx.fillRect(65, 200, 770, 930);
      ctx.strokeRect(65, 200, 770, 930);

      ctx.fillStyle = '#F7D788';
      ctx.font = 'bold 92px "JetBrains Mono", monospace';
      ctx.fillText(`${shareRecord.correctCount} / ${shareRecord.totalQuestions}`, 450, 325);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px "Noto Sans SC", sans-serif';
      ctx.fillText(
        `正确率 ${shareRecord.accuracy}%  ·  ${diffCfg.label}  ·  观察 ${diffCfg.observeSeconds}秒`,
        450,
        385
      );

      const wpCanvas = document.createElement('canvas');
      wpCanvas.width = 420;
      wpCanvas.height = 460;
      renderWallpaperToCanvas(wpCanvas, wallpaper.wallpaperId, {
        locked: !shareRecord.unlockedWallpaper,
      });
      ctx.drawImage(wpCanvas, 110, 445);
      ctx.strokeStyle = '#F5CE78';
      ctx.lineWidth = 4;
      ctx.strokeRect(110, 445, 420, 460);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#F5CE78';
      ctx.font = 'bold 34px "Noto Serif SC", serif';
      ctx.fillText(`挑战荣誉：${honorName}`, 565, 560);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px "Noto Sans SC", sans-serif';
      ctx.fillText(wallpaper.title, 565, 625);
      ctx.fillStyle = '#C8C3E0';
      ctx.font = '24px "Noto Sans SC", sans-serif';
      ctx.fillText(`${wallpaper.rarity} ${rarityCfg.label} · ${wallpaper.category}`, 565, 668);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px "Noto Sans SC", sans-serif';
      ctx.fillText(`${profile.nickname}  LV.${String(profile.level).padStart(2, '0')}`, 110, 995);
      ctx.fillStyle = '#C8C3E0';
      ctx.font = '22px "Noto Sans SC", sans-serif';
      ctx.fillText('你能记住更多细节吗？邀请好友挑战我的记忆纪录！', 110, 1045);

      ctx.strokeStyle = 'rgba(245,206,120,0.45)';
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(645, 945, 145, 145);
      ctx.setLineDash([]);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#C8C3E0';
      ctx.font = '18px "Noto Sans SC", sans-serif';
      ctx.fillText('微信官方', 717, 1012);
      ctx.fillText('小程序码预留区', 717, 1040);

      const url = canvas.toDataURL('image/png');
      const res = await WeChatAdapter.saveImageToPhotosAlbum(
        url,
        `memory-realm-score-${shareRecord.recordId}.png`
      );
      showToast(res.ok ? '成绩海报已保存！' : res.reason || '保存失败', res.ok ? 'success' : 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleShareWeChat = async () => {
    const res = await WeChatAdapter.shareAppMessage({
      title: `我在《忆境》${diffCfg.label}答对 ${shareRecord.correctCount}/5 题（正确率 ${shareRecord.accuracy}%）！`,
      summary: `挑战壁纸「${wallpaper.title}」，你能超越我的记忆纪录吗？`,
    });
    showToast(
      res.method === 'clipboard' ? '战绩分享文案已复制到剪贴板！' : '已调起微信好友分享',
      'success'
    );
  };

  // Matches Mockup #7 ("忆境 · 记忆挑战·完美表现 · 5/5 · 火眼金睛")
  return (
    <ModalPanel open onClose={closeSharePoster} goldBorder maxWidthClass="max-w-[404px]">
      <div className="space-y-3.5">
        <WingedTitle
          title="忆境"
          english="MEMORY REALM"
          subtitle="记住每一个细节，收藏每一片美好。"
          size="md"
        />

        {/* Golden Winged Banner perched atop Ornate Poster Card */}
        <div className="relative pt-3">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-b from-[#FCE199] via-[#E5B04D] to-[#B67B24] border border-[#FFF7D6] text-xs font-bold text-[#281604] whitespace-nowrap shadow-[0_4px_14px_rgba(242,198,109,0.5)]">
              ✦ {isPerfect ? '记忆挑战 · 完美表现' : '记忆挑战 · 真实战绩'} ✦
            </span>
          </div>

          <OrnateFrame variant="gold" innerClassName="pt-6 pb-4 px-3.5 space-y-3.5">
            {/* Giant Score */}
            <div className="text-center">
              <div className="font-display text-[48px] font-black leading-none realm-gold-purple-text">
                {displayCorrect}/{shareRecord.totalQuestions}
              </div>
              <div className="text-sm font-bold text-[#FFF4DC] mt-1">
                ✦ {isPerfect ? '全部答对！' : `答对 ${shareRecord.correctCount} 道细节题`} ✦
              </div>
            </div>

            {/* 4-Column Metric Row */}
            <div className="grid grid-cols-4 divide-x divide-white/12 py-2 border-y border-white/12 text-center text-[11px]">
              <div className="px-1">
                <div className="text-[#B8B4D4] text-[10px]">正确率</div>
                <div className="font-num font-bold text-white mt-0.5">{shareRecord.accuracy}%</div>
              </div>
              <div className="px-1">
                <div className="text-[#B8B4D4] text-[10px]">挑战难度</div>
                <div className="font-bold text-[#DFD1FF] mt-0.5">{diffCfg.shortLabel}</div>
              </div>
              <div className="px-1">
                <div className="text-[#B8B4D4] text-[10px]">观察时间</div>
                <div className="font-num font-bold text-white mt-0.5">{diffCfg.observeSeconds}秒</div>
              </div>
              <div className="px-1">
                <div className="text-[#B8B4D4] text-[10px]">挑战壁纸</div>
                <div className="font-bold text-[#FFE8A3] mt-0.5 truncate">{wallpaper.title}</div>
              </div>
            </div>

            {/* Left Gold-Framed Wallpaper + Right Painterly Eye Honor Emblem */}
            <div className="grid grid-cols-2 gap-3 items-center">
              <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-[#F5CE78]/85 shadow-[0_0_16px_rgba(242,198,109,0.28)]">
                <WallpaperCanvas
                  wallpaperId={wallpaper.wallpaperId}
                  locked={!shareRecord.unlockedWallpaper}
                  width={260}
                  height={260}
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0E1022]/95 to-transparent px-2 py-1 text-center text-[10px] font-bold text-[#FFE8A3] truncate">
                  {wallpaper.rarity} {rarityCfg.label} · {wallpaper.title}
                </div>
              </div>

              <div className="text-center space-y-1">
                <OrnamentDivider label="挑战荣誉" className="!text-[11px]" />
                <div className="mx-auto w-[108px] h-[82px] flex items-center justify-center">
                  <img
                    src="/assets/game/icon_honor_eye.jpg"
                    alt="挑战荣誉"
                    draggable={false}
                    className="w-full h-full object-contain mix-blend-screen anim-badge-flip select-none"
                    style={{
                      maskImage:
                        'radial-gradient(ellipse 72% 72% at 50% 50%, black 54%, transparent 96%)',
                      WebkitMaskImage:
                        'radial-gradient(ellipse 72% 72% at 50% 50%, black 54%, transparent 96%)',
                    }}
                  />
                </div>
                <div className="font-display text-base font-bold text-[#FFF6DC] leading-tight">
                  {honorName}
                </div>
                <div className="text-[10px] text-[#C8C3E0]">
                  在{diffCfg.label}中完成挑战
                </div>
              </div>
            </div>

            {/* Bottom Player Card + Official Mini Program QR Reserved Slot (§7.4) */}
            <div className="pt-2.5 border-t border-white/12 flex items-center justify-between gap-2.5">
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <PlayerAvatar avatarId={profile.avatarId} frame={profile.avatarFrame} size="sm" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{profile.nickname}</div>
                    <div className="text-[10px] text-[#DFD1FF] truncate">
                      LV.{String(profile.level).padStart(2, '0')}「{profile.title}」
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-[#C8C3E0] leading-snug">
                  你能记住更多细节吗？邀请好友，挑战我的记忆纪录！
                </p>
              </div>

              <div className="flex flex-col items-center shrink-0">
                <div className="w-[62px] h-[62px] rounded-xl border border-dashed border-[#F5CE78]/55 bg-[#121328]/85 flex flex-col items-center justify-center text-center p-1">
                  <QrCode className="w-6 h-6 text-[#DFD1FF]" />
                  <span className="text-[7px] text-[#B8B4D4] leading-tight mt-0.5">小程序码区</span>
                </div>
                <span className="text-[9px] text-[#B8B4D4] mt-1">扫码挑战我的纪录</span>
              </div>
            </div>
          </OrnateFrame>
        </div>

        {/* Bottom Buttons (Matches Mockup #7) */}
        <div className="space-y-2 px-3">
          <FantasyButton size="md" fullWidth shimmer onClick={handleShareWeChat}>
            <Share2 className="w-4 h-4 text-[#FFE8A3]" />
            <span>分享给好友</span>
          </FantasyButton>
          <div className="flex justify-center">
            <FantasyButton
              size="sm"
              variant="slate"
              disabled={exporting}
              className="min-w-[170px]"
              onClick={handleSavePoster}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exporting ? '生成海报中...' : '保存成绩海报'}</span>
            </FantasyButton>
          </div>
          <div className="text-center text-[10px] text-[#A9A5C8]">
            邀请好友一起挑战，看看谁的记忆力更强。
          </div>
        </div>
      </div>
    </ModalPanel>
  );
};
