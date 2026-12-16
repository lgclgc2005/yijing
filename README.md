# 《忆境 MEMORY REALM》

> **记住每一个细节，收藏每一片美好。**
> 视觉记忆挑战 · 高清壁纸收藏 · 成长任务 · 异步好友对决

---

## 一、项目概览与核心功能

本项目严格依据《忆境 MEMORY REALM》微信小游戏产品需求与 UI 动效开发规范 V2.0 实现，完整覆盖 **20 个页面与核心交互状态**：

1. **游戏首页**：玩家状态栏、今日精选 SSR 壁纸、视差动效、今日数据统计、快捷入口与推荐壁纸。
2. **观察记忆**：壁纸由模糊至清晰渐显、基于真实时间戳（`Date.now()`）的不可暂停倒计时环、5 秒金色预警、3 秒脉冲、1 秒提示音、归零快速模糊隐藏并自动进入答题。
3. **记忆答题与正确反馈**：每局 5 道四选一随机题、严禁展示壁纸缩略图、80ms 交错入场、选中立即锁定、超时判错、正确金色对勾与连击光效、错误柔和红框与轻抖反馈。
4. **挑战成功与失败结算**：成功播放紫金记忆水晶聚能绽放与壁纸卡片揭示动画（支持轻触跳过装饰动画）；失败展示模糊剪影与明确解锁条件。
5. **壁纸高清预览与保存**：支持轻量缩放预览、收藏爱心粒子、通过 `WeChatAdapter` 导出 1080×1440 高清 PNG 壁纸。
6. **探索记忆世界（关卡选择）**：六大秘境浮空岛地图 + 全部 20 关卡总览，支持简单 / 普通 / 困难 / 专家四档难度配置。
7. **壁纸收藏馆与未解锁图鉴详情**：N / R / SR / SSR 筛选、最新解锁排序、NEW 标签；未解锁壁纸仅渲染低清模糊剪影，不暴露高清画面。
8. **成长、成就、每日任务、七日签到**：LV.1–LV.30 等级体系、自动升级弹窗（一次性防重领校验）、11 项荣誉成就、5 项每日任务 + 3 档活跃度宝箱、7 日连续签到（第 7 天赠送限定 SSR 壁纸「星夜花园」）。
9. **排行榜与好友记忆对决（异步 PK）**：全服总榜 / 本周榜 / 好友榜、金银铜三甲领奖台、独立于金币与广告的公平竞技积分公式 `S = (100×C + 20×P + 30×F) × D`；好友 PK 采用确定性同题种子与用时胜负判定。
10. **激励视频广告适配器、成绩分享海报、游戏设置**：覆盖 9 种完整广告状态机与每日上限控制；Canvas 实时生成成绩分享海报（预留官方小程序码区域，不使用伪造二维码）；完整音效、震动、减动画、低性能省电模式设置。

---

## 二、目录结构

```text
src/
├── config/gameConfig.ts        # 难度参数、稀有度门槛、LV1-30经验表、签到/成就/广告上限配置
├── types/game.ts               # 全量数据模型定义（PlayerProfile, Wallpaper, Question 等）
├── platform/WeChatAdapter.ts   # 微信小游戏统一适配层（存储、分享、保存相册、震动、安全区）
├── effects/
│   ├── AudioManager.ts         # Web Audio 合成音效与空灵背景旋律引擎
│   ├── ParticleManager.ts      # 统一粒子事件总线
│   └── AnimationManager.ts     # 作用域计时器与动画生命周期管理器
├── data/
│   ├── artPrimitives.ts        # 高清壁纸分层绘画基础图元
│   ├── wallpaperArt.ts         # 21 幅主题数字艺术壁纸渲染器与 1080×1440 HD 导出
│   ├── wallpapers.ts           # 21 张壁纸元数据（覆盖 8 大主题 + 7日限定壁纸）
│   ├── questionsPart1.ts       # 第 01–10 关共 150 道视觉核验题目
│   ├── questionsPart2.ts       # 第 11–21 关共 165 道视觉核验题目
│   └── questions.ts            # 315 道审核题库索引
├── systems/
│   ├── GameLogic.ts            # 挑战、成长、结算、成就、每日任务、排行榜、好友PK纯逻辑系统
│   └── GameStore.tsx           # 全局状态管理与本地持久化
├── components/
│   ├── ParticleLayer.tsx       # 全屏星尘与庆祝粒子画布
│   ├── WallpaperCanvas.tsx     # 壁纸画布组件（支持锁定态模糊剪影）
│   └── ui/                     # 统一手游 UI 组件库
└── scenes/                     # 全部 20 个页面与核心弹层
```

---

## 三、启动与构建

```bash
npm install
npm run dev      # 启动本地开发服务（端口 3000）
npm run lint     # TypeScript 严格类型校验
npm run build    # 构建生产包至 dist/
```

---

## 四、微信小游戏适配与后续服务端接入说明

1. **微信小游戏适配层**：`src/platform/WeChatAdapter.ts` 已对 `wx.login`、`wx.shareAppMessage`、`wx.saveImageToPhotosAlbum`、`wx.vibrateShort`、`wx.getStorageSync/setStorageSync` 与 `wx.getSystemInfoSync` 做了统一封装。真机打包至微信小游戏时，仅需在适配层中挂载 `wx.createRewardedVideoAd` 实例并替换 `RewardedAdModal` 模拟播放即可。
2. **服务端防作弊迁移接口**：
   - 将 `ChallengeSystem.selectQuestions` 与答题校验迁移至服务端接口（`POST /api/challenge/start` 下发不含 `correctAnswer` 的题目列表，`POST /api/challenge/submit` 服务端校验答案并返回 `ChallengeRecord`）。
   - 未解锁高清壁纸由服务端 COS/CDN 签发短期签名 URL，仅在服务端确认解锁后下发高清资源。
   - 广告激励发放接入微信服务端回调校验，排行榜接入 Redis ZSET 与每日有效竞技局数防刷限制。

---

## 五、已知说明（第一/二阶段本地原型范围）

- 排行榜、好友异步 PK 应战与激励视频当前采用可完整交互的本地适配器模拟实现，所有核心规则、奖励隔离与每日上限均按正式版逻辑严格执行。
- 成绩海报中的二维码区域按规范保留为「微信官方小程序码预留区」，待上线审核后接入 `wxacode.getUnlimited` 动态生成真实小程序码。
