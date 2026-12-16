import React, { useState } from 'react';
import { ChevronLeft, Download, Heart, Share2, Star, ZoomIn, ZoomOut } from 'lucide-react';
import { exportWallpaperDataUrl } from '../data/wallpaperArt';
import { WALLPAPER_MAP } from '../data/wallpapers';
import { WallpaperCanvas } from '../components/WallpaperCanvas';
import { FantasyButton, GradientButton, RarityBadge } from '../components/ui';
import { WeChatAdapter } from '../platform/WeChatAdapter';
import { useGame } from '../systems/GameStore';

export const WallpaperPreviewScene: React.FC = () => {
  const {
    previewWallpaperId,
    collection,
    goBack,
    toggleFavorite,
    showToast,
    navigate,
    openSharePoster,
    recentChallenges,
  } = useGame();

  const [zoomed, setZoomed] = useState(false);
  const [saving, setSaving] = useState(false);

  const wallpaper = previewWallpaperId ? WALLPAPER_MAP[previewWallpaperId] : undefined;
  const record = previewWallpaperId ? collection[previewWallpaperId] : undefined;

  if (!wallpaper || !record) {
    return (
      <div className="flex-1 min-h-screen flex flex-col items-center justify-center p-6 text-center gap-4">
        <p className="text-sm text-[#C6C0DF]">尚未解锁该壁纸，无法预览高清原图。</p>
        <GradientButton onClick={() => navigate('collection')}>返回收藏馆</GradientButton>
      </div>
    );
  }

  const unlockedDate = (() => {
    const d = new Date(record.unlockedAt);
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  })();

  const handleSaveHD = async () => {
    setSaving(true);
    try {
      const dataUrl = exportWallpaperDataUrl(wallpaper.wallpaperId, wallpaper.title);
      const res = await WeChatAdapter.saveImageToPhotosAlbum(
        dataUrl,
        `memory-realm-${wallpaper.wallpaperId}.png`
      );
      if (res.ok) {
        showToast(`已保存高清壁纸「${wallpaper.title}」`, 'success');
      } else {
        showToast(res.reason || '保存失败，请检查权限设置', 'error');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleShare = async () => {
    const matchingChallenge = recentChallenges.find((c) => c.wallpaperId === wallpaper.wallpaperId);
    if (matchingChallenge) {
      openSharePoster(matchingChallenge);
      return;
    }
    const res = await WeChatAdapter.shareAppMessage({
      title: `我在《忆境》解锁了${wallpaper.rarity}壁纸「${wallpaper.title}」！`,
      summary: wallpaper.description,
    });
    showToast(
      res.method === 'clipboard' ? '分享文案已复制到剪贴板！' : '已调起壁纸分享',
      'success'
    );
  };

  // Full-bleed vertical HD Preview matching Mockup #11 ("收藏馆·壁纸详情")
  return (
    <div className="relative flex-1 min-h-screen flex flex-col justify-between overflow-hidden bg-[#0E1022] anim-fade-up">
      {/* Full-bleed background vertical artwork */}
      <div
        onClick={() => setZoomed((z) => !z)}
        className="absolute inset-0 cursor-zoom-in overflow-hidden"
      >
        <div
          className="w-full h-full transition-transform duration-500 ease-out"
          style={{ transform: zoomed ? 'scale(1.32)' : 'scale(1)' }}
        >
          <WallpaperCanvas
            wallpaperId={wallpaper.wallpaperId}
            variant="vertical"
            width={860}
            height={1400}
          />
        </div>
        {/* Subtle top & bottom gradient scrims so text & floating buttons pop */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0D0E22]/85 via-[#0D0E22]/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#0D0E22]/96 via-[#121329]/55 to-transparent" />
      </div>

      {/* Floating Top Bar (Matches Mockup #11) */}
      <header className="relative z-20 flex items-start justify-between px-4 pt-4">
        <div className="flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={goBack}
            aria-label="返回"
            className="w-11 h-11 rounded-full bg-[#1C1D38]/75 border border-[#D4C5F5]/45 backdrop-blur-md flex items-center justify-center text-[#F5D280] hover:border-[#F5D280] active:scale-90 transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-[10px] text-[#E6E0F5] drop-shadow">返回</span>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="w-4 h-px bg-[#F5CE78]/60" />
          <span className="px-4 py-1.5 rounded-full bg-[#191A34]/75 border border-[#C7B6EC]/40 backdrop-blur-md text-xs font-semibold text-[#F6DF9F] tracking-wider shadow-lg">
            收藏馆 · 壁纸详情
          </span>
          <span className="w-4 h-px bg-[#F5CE78]/60" />
        </div>

        <div className="flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={() => toggleFavorite(wallpaper.wallpaperId)}
            aria-label={record.isFavorite ? '取消收藏' : '加入收藏'}
            className="w-11 h-11 rounded-full bg-gradient-to-b from-[#45325C]/85 to-[#221A3B]/85 border border-[#F5CE78]/65 backdrop-blur-md flex items-center justify-center cursor-pointer active:scale-90 transition-transform shadow-[0_0_16px_rgba(242,198,109,0.3)]"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                record.isFavorite ? 'fill-[#FF9EC6] text-[#FF9EC6]' : 'text-white/85'
              }`}
            />
          </button>
          <span className="text-[10px] text-[#E6E0F5] drop-shadow">
            {record.isFavorite ? '已收藏' : '收藏'}
          </span>
        </div>
      </header>

      {/* Subtle Zoom indicator button */}
      <button
        type="button"
        onClick={() => setZoomed((z) => !z)}
        aria-label={zoomed ? '还原缩放' : '放大查看'}
        className="relative z-20 self-end mr-4 my-auto w-9 h-9 rounded-full bg-[#14152B]/65 border border-white/20 backdrop-blur-md flex items-center justify-center text-white/90 cursor-pointer"
      >
        {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
      </button>

      {/* Bottom Frosted Glass Info Sheet (Matches Mockup #11) */}
      <div className="relative z-20 px-3.5 pb-3 space-y-2.5">
        <div className="realm-glass-gold rounded-2xl p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h1 className="font-display text-[22px] font-bold text-[#FFF7DE] leading-tight">
                {wallpaper.title}
              </h1>
              <div className="font-latin text-[10px] tracking-[0.2em] text-[#E7D09B] mt-0.5 uppercase">
                {wallpaper.englishTitle}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
              <RarityBadge rarity={wallpaper.rarity} />
              <span className="px-2 py-0.5 rounded-full bg-[#24395A]/85 border border-[#72C8FF]/55 text-[10px] font-semibold text-[#BBE8FF]">
                {wallpaper.category}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] text-[#C8C3E0]">解锁时间：{unlockedDate}</div>
            <p className="text-xs text-white/92 leading-relaxed">「{wallpaper.description}」</p>
          </div>

          <div className="grid grid-cols-12 gap-2 pt-1">
            <div className="col-span-5">
              <FantasyButton
                size="sm"
                fullWidth
                shimmer
                disabled={saving}
                onClick={handleSaveHD}
                className="!px-2.5 !min-h-[40px]"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{saving ? '保存中' : '保存高清壁纸'}</span>
              </FantasyButton>
            </div>
            <button
              type="button"
              onClick={() => toggleFavorite(wallpaper.wallpaperId)}
              className="col-span-3 min-h-[40px] px-1.5 rounded-xl bg-[#292A48]/90 border border-[#F5CE78]/45 text-[11px] font-semibold text-[#FFF2CE] inline-flex items-center justify-center gap-1 hover:border-[#F5CE78] cursor-pointer whitespace-nowrap"
            >
              <Star
                className={`w-3.5 h-3.5 shrink-0 ${
                  record.isFavorite ? 'fill-[#F5CE78] text-[#F5CE78]' : 'text-[#F5CE78]'
                }`}
              />
              <span>{record.isFavorite ? '已收藏' : '设为收藏'}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="col-span-4 min-h-[40px] px-2 rounded-xl bg-[#292A48]/90 border border-[#C6B3EF]/40 text-[11px] font-semibold text-[#EFEAFF] inline-flex items-center justify-center gap-1 hover:border-[#F5CE78]/60 cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 text-[#F5CE78] shrink-0" />
              <span>分享壁纸</span>
            </button>
          </div>
        </div>

        <div className="text-center text-[10px] text-[#C4C0DB]/80 tracking-wider">
          ✦ 忆境 MEMORY REALM · 每一张壁纸都是一次记忆冒险 ✦
        </div>
      </div>
    </div>
  );
};
