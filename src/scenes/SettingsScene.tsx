import React, { useState } from 'react';
import {
  Bell,
  ChevronRight,
  Cpu,
  FileText,
  HelpCircle,
  Headphones,
  MessageSquare,
  Music,
  RotateCcw,
  Settings,
  Shield,
  Smartphone,
  Sparkles,
  UserCheck,
  Volume2,
} from 'lucide-react';
import { ArcaneHeader, GradientButton, ModalPanel } from '../components/ui';
import { useGame } from '../systems/GameStore';

type InfoSheetKey =
  | null
  | 'account'
  | 'terms'
  | 'privacy'
  | 'pii'
  | 'help'
  | 'faq'
  | 'support'
  | 'feedback'
  | 'reset';

const ToggleRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ icon, label, checked, onChange }) => (
  <div className="flex items-center justify-between gap-3 py-3 border-b border-white/8 last:border-b-0">
    <div className="flex items-center gap-3 min-w-0">
      <span className="text-[#F5CE78] shrink-0">{icon}</span>
      <span className="text-sm font-medium text-[#F5F2FF]">{label}</span>
    </div>
    {/* Luminous Cyan-Purple Switch matching Mockup #4 */}
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full border transition-all duration-200 cursor-pointer shrink-0 ${
        checked
          ? 'bg-gradient-to-r from-[#5AD7D4] via-[#7E6AF0] to-[#9E75FF] border-[#8CF2EE]/75 shadow-[0_0_12px_rgba(126,106,240,0.55)]'
          : 'bg-[#15162B] border-white/20'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-[18px] h-[18px] rounded-full bg-gradient-to-b from-[#FFFDF2] to-[#EBD39D] shadow transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

const NavRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}> = ({ icon, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full flex items-center justify-between gap-3 py-3 border-b border-white/8 last:border-b-0 text-left hover:text-[#F5CE78] transition-colors cursor-pointer"
  >
    <span className="flex items-center gap-3 text-sm text-[#F5F2FF]">
      <span className="text-[#F5CE78]">{icon}</span>
      {label}
    </span>
    <ChevronRight className="w-4 h-4 text-[#A9A5C8]" />
  </button>
);

export const SettingsScene: React.FC = () => {
  const { profile, settings, updateSettings, goBack, resetAllProgress, showToast } = useGame();
  const [sheet, setSheet] = useState<InfoSheetKey>(null);
  const [feedbackText, setFeedbackText] = useState('');

  const sheetContent: Record<Exclude<InfoSheetKey, null | 'feedback' | 'reset'>, { title: string; body: string }> = {
    account: {
      title: '账号信息',
      body: `当前旅人昵称：${profile.nickname}\n旅人 ID：${profile.playerId}\n存档方式：微信小游戏适配层本地持久化存储。`,
    },
    terms: {
      title: '用户协议',
      body: '《忆境 MEMORY REALM》是一款健康绿色的视觉记忆与壁纸收藏休闲游戏。所有壁纸仅供个人欣赏与手机桌面使用。',
    },
    privacy: {
      title: '隐私政策',
      body: '本游戏当前仅在您的设备本地保存挑战记录、收藏进度与偏好设置，不收集任何个人敏感信息。',
    },
    pii: {
      title: '个人信息保护指引',
      body: '您可以随时在设置中重置或清除本地游戏存档。若未来接入微信登录与好友排行榜，仅使用您的公开头像与昵称。',
    },
    help: {
      title: '游戏帮助',
      body: '1. 在关卡界面选择壁纸与难度（简单20秒 / 普通15秒 / 困难10秒 / 专家5秒）。\n2. 倒计时期间请重点记忆画面中的物体数量、颜色、位置与细节关系。\n3. 画面隐藏后回答5道随机题，达成对应稀有度要求即可永久解锁高清壁纸！',
    },
    faq: {
      title: '常见问题',
      body: 'Q：为什么答对3题没有解锁SSR壁纸？\nA：N级需简单模式答对2题；R级需普通模式答对3题；SR级需困难模式答对4题；SSR传说级需专家模式答对5题！\n\nQ：广告奖励会影响排行榜排名吗？\nA：不会。竞技积分与金币、签到和广告完全隔离。',
    },
    support: {
      title: '联系客服',
      body: '客服支持时间：每日 09:00 - 21:00\n您也可以通过「意见反馈」提交问题与壁纸主题建议。',
    },
  };

  return (
    <div className="flex-1 flex flex-col pb-5 anim-fade-up">
      <ArcaneHeader
        title="游戏设置"
        subtitle="GAME SETTINGS"
        onBack={goBack}
        rightSlot={
          <span className="w-9 h-9 rounded-full bg-[#242246]/85 border border-[#F5CE78]/45 flex items-center justify-center text-[#F5CE78]">
            <Settings className="w-4 h-4" />
          </span>
        }
      />

      <div className="px-3.5 pt-3 space-y-3">
        {/* Sound */}
        <div className="realm-glass rounded-2xl px-4 py-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5CE78] py-2 border-b border-white/10">
            <Music className="w-3.5 h-3.5" />
            声音设置
          </div>
          <ToggleRow
            icon={<Volume2 className="w-4 h-4" />}
            label="背景音乐"
            checked={settings.bgmEnabled}
            onChange={(v) => updateSettings({ bgmEnabled: v })}
          />
          <ToggleRow
            icon={<Music className="w-4 h-4" />}
            label="游戏音效"
            checked={settings.sfxEnabled}
            onChange={(v) => updateSettings({ sfxEnabled: v })}
          />
        </div>

        {/* Experience */}
        <div className="realm-glass rounded-2xl px-4 py-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5CE78] py-2 border-b border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            游戏体验
          </div>
          <ToggleRow
            icon={<Smartphone className="w-4 h-4" />}
            label="震动反馈"
            checked={settings.hapticsEnabled}
            onChange={(v) => updateSettings({ hapticsEnabled: v })}
          />
          <ToggleRow
            icon={<Sparkles className="w-4 h-4" />}
            label="动画效果"
            checked={settings.animationsEnabled}
            onChange={(v) => updateSettings({ animationsEnabled: v })}
          />
          <ToggleRow
            icon={<Cpu className="w-4 h-4" />}
            label="低性能省电模式"
            checked={settings.lowPerformanceMode}
            onChange={(v) => updateSettings({ lowPerformanceMode: v })}
          />
          <ToggleRow
            icon={<Bell className="w-4 h-4" />}
            label="游戏提醒"
            checked={settings.remindersEnabled}
            onChange={(v) => updateSettings({ remindersEnabled: v })}
          />
        </div>

        {/* Account & Privacy */}
        <div className="realm-glass rounded-2xl px-4 py-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5CE78] py-2 border-b border-white/10">
            <Shield className="w-3.5 h-3.5" />
            账号与隐私
          </div>
          <NavRow icon={<UserCheck className="w-4 h-4" />} label="账号信息" onClick={() => setSheet('account')} />
          <NavRow icon={<FileText className="w-4 h-4" />} label="用户协议" onClick={() => setSheet('terms')} />
          <NavRow icon={<Shield className="w-4 h-4" />} label="隐私政策" onClick={() => setSheet('privacy')} />
          <NavRow icon={<Shield className="w-4 h-4" />} label="个人信息保护指引" onClick={() => setSheet('pii')} />
        </div>

        {/* Help & Support */}
        <div className="realm-glass rounded-2xl px-4 py-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5CE78] py-2 border-b border-white/10">
            <HelpCircle className="w-3.5 h-3.5" />
            帮助与支持
          </div>
          <NavRow icon={<HelpCircle className="w-4 h-4" />} label="游戏帮助" onClick={() => setSheet('help')} />
          <NavRow icon={<HelpCircle className="w-4 h-4" />} label="常见问题" onClick={() => setSheet('faq')} />
          <NavRow icon={<Headphones className="w-4 h-4" />} label="联系客服" onClick={() => setSheet('support')} />
          <NavRow icon={<MessageSquare className="w-4 h-4" />} label="意见反馈" onClick={() => setSheet('feedback')} />
        </div>

        {/* Reset & Signature Footer (Matches Mockup #4) */}
        <div className="pt-2 text-center space-y-2.5">
          <button
            type="button"
            onClick={() => setSheet('reset')}
            className="inline-flex items-center gap-1.5 text-xs text-[#F07883]/90 hover:text-[#F07883] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重置本地游戏存档
          </button>
          <div className="text-xs text-[#DFD8F2] space-y-0.5">
            <div className="font-display font-bold text-[#F7DC98]">✧ 忆境 MEMORY REALM ✧</div>
            <div className="text-[11px] text-[#B8B4D4]">版本号 V2.0.0</div>
            <div className="text-[11px] text-[#A29EC2]">让每一次记忆，都成为美好收藏。</div>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      {sheet && sheet !== 'feedback' && sheet !== 'reset' && (
        <ModalPanel open onClose={() => setSheet(null)} title={sheetContent[sheet].title}>
          <p className="text-xs text-white/90 whitespace-pre-line leading-relaxed">
            {sheetContent[sheet].body}
          </p>
          <div className="mt-4">
            <GradientButton size="sm" fullWidth onClick={() => setSheet(null)}>
              我知道了
            </GradientButton>
          </div>
        </ModalPanel>
      )}

      {/* Feedback Modal */}
      <ModalPanel open={sheet === 'feedback'} onClose={() => setSheet(null)} title="意见反馈">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!feedbackText.trim()) return;
            setFeedbackText('');
            setSheet(null);
            showToast('感谢您的宝贵建议，我们已收到反馈！', 'success');
          }}
          className="space-y-3"
        >
          <textarea
            rows={4}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="请写下您希望新增的壁纸主题、难度建议或体验问题..."
            className="w-full p-3 rounded-xl bg-[#101124] border border-white/15 text-xs text-white focus:outline-none focus:border-[#9B7BFF]"
          />
          <GradientButton type="submit" size="sm" fullWidth>
            提交反馈
          </GradientButton>
        </form>
      </ModalPanel>

      {/* Reset Confirm Modal */}
      <ModalPanel open={sheet === 'reset'} onClose={() => setSheet(null)} title="确认重置存档？">
        <p className="text-xs text-[#C8C3E0] leading-relaxed mb-4">
          此操作将清除当前本地保存的等级、金币、收藏壁纸与签到记录并恢复初始状态。
        </p>
        <div className="grid grid-cols-2 gap-3">
          <GradientButton size="sm" variant="secondary" onClick={() => setSheet(null)}>
            取消
          </GradientButton>
          <GradientButton
            size="sm"
            variant="primary"
            onClick={() => {
              setSheet(null);
              resetAllProgress();
            }}
          >
            确认重置
          </GradientButton>
        </div>
      </ModalPanel>
    </div>
  );
};
