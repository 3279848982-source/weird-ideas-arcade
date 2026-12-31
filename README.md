# 怪想法游乐场 · Weird Idea Arcade 🧠🕹️

灵感源自独立创作者 **혐규 (Hyeomgyu)** 的脑洞游乐场（`aaffffffffff123-lang.github.io`）——采用**纯静态零依赖架构**，把脑子里奇奇怪怪的念头做成一个个点开即玩的极简手绘风互动小网页。

## 📂 目录结构

```text
weird-ideas-arcade/
├── index.html                    # 脑洞游乐场集成主页 + 随手记孵化箱 + 手绘涂鸦板
├── assets/
│   ├── arcade.css                # 极简暖白纸感 + 手绘描边视觉样式
│   ├── shared-kit.js             # 公共合成音效引擎 (WebAudio) + 手绘小表情 + 子页面顶部返回栏
│   ├── ideas-registry.js         # 已上线互动小网页清单（新增作品只需在这里加一项）
│   └── arcade.js                 # 主页交互、中英切换、随手记孵化箱、一键生成 AI 施工指令
└── ideas/
    ├── siddhartha/index.html     # #06 《悉达多》（标签跑酷单行道 + 人设不符卡关 + 左右连滑三次破界到河边真结局）
    ├── tarot-draw/index.html     # #05 《直觉塔罗抽牌机》（78张梦幻水彩全牌组 + 双月眠猫统一卡背 + 全牌图鉴 + 大白话解读）
    ├── love-duel/index.html      # #04 《恋爱怪题比大小》（17+6道怪题 + 同屏盲填翻牌 & 异地链接挑战 + 双人鉴定书）
    ├── cut-to-fit/index.html     # #01 《强行合群积木》（活积木 + 剪刀虚线裁切 + 边角料桶）
    ├── pluck-thoughts/index.html # #02 《凌晨三点拔杂念》（头顶拔除黑历史杂草 + 好梦开花）
    └── crumple-toss/index.html   # #03 《废话揉纸团投篮》（写怪话揉成纸团 + 摇头风扇物理投篮）
```

---

## 🎮 本地打开方式

- **方式一（直接双击）**：直接用浏览器打开 [index.html](./index.html) 即可游玩所有模块（无需打包编译）。
- **方式二（本地预览服务）**：在当前目录运行：
  ```bash
  python3 -m http.server 8765
  ```
  然后浏览器访问 `http://localhost:8765`。

---

## 🥚 平时怎么记录 & 用 AI 把想法变成新网页？

1. **随手记脑洞**：打开主页，点击右上角 **`+ 记一个怪想法`**，写下标题、奇怪玩法设定，选个搞怪表情或直接在内置小画板上随手画个草图，存入「随手记孵化箱」。
2. **一键交给 AI 施工**：想把孵化箱里的某个点子真正做出来时，点击卡片上的 **`✨ 复制 AI 指令`**，直接粘贴发给 Antigravity（或任何 AI 编程助手）。
3. **自动挂载上线**：AI 会在 `ideas/<新作品代号>/index.html` 生成独立可玩页面，并在 `assets/ideas-registry.js` 顶部添加登记信息，刷新主页即可开玩！

---

## 🚀 免费发布到 GitHub Pages（拥有 `xxx.github.io` 专属网址）

1. 登录 GitHub，点击右上角 **New repository**：
   - 如果想用根域名 `https://<你的用户名>.github.io/`，仓库名填 `<你的用户名>.github.io`；
   - 如果想用子路径 `https://<你的用户名>.github.io/weird-arcade/`，仓库名填 `weird-arcade`（Visibility 选 **Public**）。
2. 把本文件夹里的所有文件上传（Upload files）或 `git push` 到仓库 `main` 分支。
3. 打开仓库 **Settings → Pages**：
   - 在 **Build and deployment → Source** 选择 **`Deploy from a branch`**；
   - Branch 选择 **`main`** / **`/(root)`**，点击 **Save**。
4. 等待约 1 分钟，你的专属脑洞游乐场就会正式上线，每个子想法也都会拥有像 `https://xxx.github.io/weird-arcade/ideas/cut-to-fit/` 这样可单独分享给朋友玩的链接！
