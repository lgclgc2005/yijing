// Unified Platform Adapter (Chapter 11.2)
// Core gameplay exclusively calls WeChatAdapter and never touches window/wx APIs directly.

interface WxMiniGameGlobal {
  login?: (opts: { success?: (res: { code: string }) => void; fail?: (err: unknown) => void }) => void;
  shareAppMessage?: (opts: { title: string; query?: string; imageUrl?: string }) => void;
  saveImageToPhotosAlbum?: (opts: {
    filePath: string;
    success?: () => void;
    fail?: (err: unknown) => void;
  }) => void;
  vibrateShort?: (opts?: { type?: 'heavy' | 'medium' | 'light' }) => void;
  getStorageSync?: (key: string) => string;
  setStorageSync?: (key: string, data: string) => void;
  removeStorageSync?: (key: string) => void;
  getSystemInfoSync?: () => { safeArea?: { top: number; bottom: number }; windowHeight?: number };
}

function getWx(): WxMiniGameGlobal | null {
  const g = globalThis as unknown as { wx?: WxMiniGameGlobal };
  return g.wx ?? null;
}

export interface SaveImageResult {
  ok: boolean;
  reason?: string;
}

export interface SharePayload {
  title: string;
  summary?: string;
  query?: string;
  imageUrl?: string;
}

export const WeChatAdapter = {
  isWeChatRuntime(): boolean {
    return Boolean(getWx()?.getSystemInfoSync);
  },

  async login(): Promise<{ playerId: string; isWeChat: boolean }> {
    const wx = getWx();
    if (wx?.login) {
      return new Promise((resolve) => {
        wx.login?.({
          success: (res) => resolve({ playerId: `WX_${res.code.slice(0, 8)}`, isWeChat: true }),
          fail: () => resolve({ playerId: 'MR20261216', isWeChat: false }),
        });
      });
    }
    return { playerId: 'MR20261216', isWeChat: false };
  },

  storageGet<T>(key: string): T | null {
    try {
      const wx = getWx();
      const raw = wx?.getStorageSync
        ? wx.getStorageSync(key)
        : globalThis.localStorage?.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  storageSet<T>(key: string, value: T): boolean {
    try {
      const serialized = JSON.stringify(value);
      const wx = getWx();
      if (wx?.setStorageSync) {
        wx.setStorageSync(key, serialized);
      } else {
        globalThis.localStorage?.setItem(key, serialized);
      }
      return true;
    } catch {
      return false;
    }
  },

  storageRemove(key: string): void {
    try {
      const wx = getWx();
      if (wx?.removeStorageSync) {
        wx.removeStorageSync(key);
      } else {
        globalThis.localStorage?.removeItem(key);
      }
    } catch {
      // ignore storage errors
    }
  },

  vibrateShort(enabled: boolean, type: 'light' | 'medium' | 'heavy' = 'light'): void {
    if (!enabled) return;
    const wx = getWx();
    if (wx?.vibrateShort) {
      wx.vibrateShort({ type });
      return;
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(type === 'heavy' ? 35 : type === 'medium' ? 20 : 12);
    }
  },

  async shareAppMessage(payload: SharePayload): Promise<{ ok: boolean; method: 'wechat' | 'clipboard' | 'fallback' }> {
    const wx = getWx();
    if (wx?.shareAppMessage) {
      wx.shareAppMessage({
        title: payload.title,
        query: payload.query,
        imageUrl: payload.imageUrl,
      });
      return { ok: true, method: 'wechat' };
    }

    const shareText = payload.summary ? `${payload.title} — ${payload.summary}` : payload.title;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        return { ok: true, method: 'clipboard' };
      }
    } catch {
      // clipboard blocked inside iframe
    }
    return { ok: true, method: 'fallback' };
  },

  async saveImageToPhotosAlbum(dataUrl: string, filename: string): Promise<SaveImageResult> {
    const wx = getWx();
    if (wx?.saveImageToPhotosAlbum) {
      return new Promise((resolve) => {
        wx.saveImageToPhotosAlbum?.({
          filePath: dataUrl,
          success: () => resolve({ ok: true }),
          fail: () => resolve({ ok: false, reason: '相册授权未开启，请在微信设置中允许保存图片' }),
        });
      });
    }
    try {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return { ok: true };
    } catch {
      return { ok: false, reason: '当前环境不支持直接下载，请长按图片保存' };
    }
  },

  getSafeAreaInsets(): { top: number; bottom: number } {
    const wx = getWx();
    if (wx?.getSystemInfoSync) {
      const info = wx.getSystemInfoSync();
      const top = info.safeArea?.top ?? 0;
      const bottom =
        info.windowHeight && info.safeArea?.bottom
          ? Math.max(0, info.windowHeight - info.safeArea.bottom)
          : 0;
      return { top, bottom };
    }
    return { top: 0, bottom: 0 };
  },
};
