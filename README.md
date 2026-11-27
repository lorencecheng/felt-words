<div align="center">

# 毛毡单词 · FELT WORDS

**给女儿的英语单词闪卡 —— 96 个词的羊毛毡手作插画 + 「一元一辅」逐条浮现记忆法**

一个 HTML 文件，双击就开，不用装 App，不用登账号，断网也能背。

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![esbuild](https://img.shields.io/badge/build-esbuild-FFCF00?logo=esbuild&logoColor=black)](https://esbuild.github.io/)
[![Single File](https://img.shields.io/badge/deliverable-single%20HTML%204.9%20MB-C4695A)](dist/felt-words.html)
[![No Framework](https://img.shields.io/badge/framework-none-789B6E)](#技术栈)
[![Words](https://img.shields.io/badge/PEP%206A-96%20words-DFA552)](#词表人教-pep-六年级上册-全-6-单元)
[![License](https://img.shields.io/badge/license-MIT-41352B)](LICENSE)

<img src="https://aka.doubaocdn.com/s/Elwo8q7VG4" width="820" alt="毛毡单词 · 单词卡">

</div>

---

## 为什么会有这个东西

我女儿六年级，数学和英语是短板。市面上的背单词 App 有两个问题：**注意力被奖励动画和排行榜抢走**，以及**卡片长得像表格**——她对着一张"单词 / 音标 / 释义"的黑白列表，五分钟就困。

所以做了这个：把每个词变成一个**真的像手工缝制的羊毛毡小物**（`science` 是薄荷绿的毡片锥形瓶、`subway` 是钻进隧道拱的紫毡车头、`angry` 是头顶冒红毛线怒气的圆脸），再用一套我自己在她身上试出来的记忆顺序把信息**一条一条缝出来**。

它是给一个具体的小孩做的，不是给所有人做的。但如果你也有一个正在被单词列表劝退的小孩，可以直接拿走。

---

## 三个核心设计

### 1. 「一元一辅」：一次只给一条

**一元**＝单词本身，是唯一的锚点；**一辅**＝音标、词性、释义、例句、记忆钩子，五条辅助信息**按顺序一条一条浮现**，点一下卡片出下一条。

理由很土但很有效：一张卡同时涌出五条信息，小孩的注意力会被"读"掉；一条一条出，她会**先猜、再验证**，猜错的瞬间才是记忆真正发生的时刻。

记忆钩子是谐音邪修（`museum`「缪贼姆」——贼都盯着博物馆里的宝贝），难听但管用，六年级的脑子就吃这一套。

### 2. 羊毛毡插画，不是图标

96 个词全部配了独立生成的羊毛毡手作插画（真缝线针脚、俯拍棚光、透明底）。为什么不用通用 emoji 或图标库：**emoji 是"符号"，插画是"场景"**。符号只能提示类别，场景能挂住细节，而细节是回忆的挂钩。

### 3. 徽章是缝出来的，不是弹出来的

12 枚刺绣布章，**每一枚的外轮廓都不一样**（圆章 / 星芒 / 盾形 / 菱形 / 猫耳帽章 / 锯齿边）。解锁那一刻布章会弹出、放烟花、配一句自己的台词。不做"换个颜色就算新徽章"的事。

<img src="https://aka.doubaocdn.com/s/6IwyCyLRnT" width="820" alt="12 枚刺绣布章">

---

## 功能清单

- **96 词 · 人教 PEP 六年级上册全 6 单元**，每单元 16 词，另带一组 34 词的拓展包
- **教材 → 年级/学期 → 单元** 双层选择器：底部弹层，每张单元卡带词量与掌握进度条
- **两种复习模式**：时序学习（点卡片逐条揭示）/ 3D 翻面复盘（正面看图，背面看全解）
- **点 🔊 发音**：浏览器原生 TTS，只读单词，不打断节奏
- **三枚毛毡按键**：不会 / 不熟 / 掌握，陶红 / 蜜黄 / 鼠尾草，按下有凹陷手感
- **积分 + 9 级等级**：单词新人 → 单词传奇（7200 分）
- **每日上限**：学 10 词拿满当日分，防止一口气刷完就再也不来
- **全本地存储**：进度写在 `localStorage`，换设备不同步，也不会被上传
- **零依赖运行**：产物是一个 HTML 文件，图片、CSS、JS、字体声明全在里面

---

## 截图

| 单词卡（U2 交通 · plane） | 单元选择弹层 |
| :-: | :-: |
| ![](https://aka.doubaocdn.com/s/hnXUJyRZMd) | ![](https://aka.doubaocdn.com/s/FXUEbHTNQM) |

| U3 计划 · visit | U4 笔友 · pen pal |
| :-: | :-: |
| ![](https://aka.doubaocdn.com/s/4aojzgoPax) | ![](https://aka.doubaocdn.com/s/VYUGGC6XMG) |

| U6 情绪 · angry | 移动端 390 / 430 |
| :-: | :-: |
| ![](https://aka.doubaocdn.com/s/lf4FIlgKfz) | ![](https://aka.doubaocdn.com/s/7t2HzobS10) |

---

## 上手

### 只想用，不想改

下载 [`dist/felt-words.html`](dist/felt-words.html)，双击。就这样。

> 4.9 MB 是因为 126 张插画全部 base64 内联在文件里 —— 换来的是"发给微信好友，对方点开就能用"。这是刻意的取舍，不是没优化。
> 需要联网的地方只有字体镜像；断网时字体会回落到系统字体，功能全部正常。

### 想改词、改画、改 UI

```bash
git clone https://github.com/lorencecheng/felt-words.git
cd felt-words
npm install
npm run build      # tsc 类型检查 → esbuild 打包 → 内联进单文件 HTML
```

- 词库在 `src/words.ts`，一个单元一个数组，七元组：`[单词, 音标, 词性, 释义, 例句英, 例句中, 记忆钩子]`
- 插画在 `assets/art/*.webp`（文件名就是单词，小写）；想让某个词换图，直接覆盖同名文件即可，`npm run build` 会自动重新内联
- 新增词：`tools/felt.py` 负责下载 → 去白底 → 500px → webp q76 → 写入素材目录
- 视觉全在 `src/template.html`（CSS 内联）；毛毡纹理是一张 180px 的 `feTurbulence` data URI
- 徽章绘制在 `src/art.ts`（`badgeSVG`），判定条件在 `src/main.ts` 的 `settle()`

---

## 词表（人教 PEP 六年级上册 · 全 6 单元）

### Unit 1 · 问路（怎么去那儿？）

`How can I get there?`

| 单词 | 词性 | 释义 |
| --- | :-: | --- |
| **science** | n. | 科学 |
| **museum** | n. | 博物馆 |
| **office** | n. | 办公室；局 |
| **bookstore** | n. | 书店 |
| **cinema** | n. | 电影院 |
| **hospital** | n. | 医院 |
| **crossing** | n. | 十字路口 |
| **straight** | adv. | 笔直地；直 |
| **interesting** | adj. | 有趣的 |
| **restaurant** | n. | 餐馆 |
| **pizza** | n. | 比萨饼 |
| **street** | n. | 街道 |
| **Italian** | adj. | 意大利的 |
| **ask** | v. | 问；请求 |
| **left** | adv. | 向左 |
| **right** | adv. | 向右；正确的 |

### Unit 2 · 交通（上学的方式）

`Ways to go to school`

| 单词 | 词性 | 释义 |
| --- | :-: | --- |
| **foot** | n. | 脚；英尺 |
| **bus** | n. | 公共汽车 |
| **plane** | n. | 飞机 |
| **taxi** | n. | 出租车 |
| **ship** | n. | 轮船 |
| **subway** | n. | 地铁 |
| **slow** | adj. | 慢的 |
| **stop** | v. | 停；停止 |
| **wait** | v. | 等；等待 |
| **traffic** | n. | 交通 |
| **light** | n. | 灯；光 |
| **rule** | n. | 规则 |
| **must** | modal v. | 必须 |
| **know** | v. | 知道；了解 |
| **fast** | adj. | 快的 |
| **early** | adj. | 早的 |

### Unit 3 · 计划（我的周末计划）

`My weekend plan`

| 单词 | 词性 | 释义 |
| --- | :-: | --- |
| **visit** | v. | 拜访；参观 |
| **film** | n. | 电影；胶片 |
| **trip** | n. | 旅行 |
| **supermarket** | n. | 超市 |
| **evening** | n. | 傍晚；晚上 |
| **tonight** | adv. | 今晚 |
| **tomorrow** | adv. | 明天 |
| **week** | n. | 周；星期 |
| **comic** | adj. | 滑稽的；连环画的 |
| **word** | n. | 单词；话语 |
| **postcard** | n. | 明信片 |
| **lesson** | n. | 课；教训 |
| **plan** | n. | 计划 |
| **need** | v. | 需要 |
| **buy** | v. | 买 |
| **share** | v. | 分享 |

### Unit 4 · 笔友（我有一个笔友）

`I have a pen pal`

| 单词 | 词性 | 释义 |
| --- | :-: | --- |
| **hobby** | n. | 爱好 |
| **pen pal** | n. | 笔友 |
| **dance** | v. | 跳舞 |
| **sing** | v. | 唱歌 |
| **dive** | v. | 跳水；潜水 |
| **piano** | n. | 钢琴 |
| **teach** | v. | 教 |
| **hiking** | n. | 徒步；远足 |
| **story** | n. | 故事 |
| **study** | v. | 学习；研究 |
| **live** | v. | 居住；生活 |
| **country** | n. | 国家；乡村 |
| **language** | n. | 语言 |
| **letter** | n. | 信；字母 |
| **dream** | n. | 梦想；梦 |
| **different** | adj. | 不同的 |

### Unit 5 · 职业（他是做什么的？）

`What does he do?`

| 单词 | 词性 | 释义 |
| --- | :-: | --- |
| **factory** | n. | 工厂 |
| **worker** | n. | 工人 |
| **postman** | n. | 邮递员 |
| **businessman** | n. | 商人 |
| **police** | n. | 警察 |
| **fisherman** | n. | 渔民 |
| **scientist** | n. | 科学家 |
| **pilot** | n. | 飞行员 |
| **coach** | n. | 教练 |
| **head** | n. | 头；负责人 |
| **engineer** | n. | 工程师 |
| **doctor** | n. | 医生 |
| **nurse** | n. | 护士 |
| **drive** | v. | 驾驶 |
| **design** | v. | 设计 |
| **job** | n. | 工作；职业 |

### Unit 6 · 情绪（你感觉怎么样？）

`How do you feel?`

| 单词 | 词性 | 释义 |
| --- | :-: | --- |
| **angry** | adj. | 生气的 |
| **afraid** | adj. | 害怕的 |
| **sad** | adj. | 难过的 |
| **worried** | adj. | 担心的 |
| **happy** | adj. | 高兴的 |
| **wear** | v. | 穿；戴 |
| **hurt** | v. | 受伤；疼 |
| **ill** | adj. | 生病的 |
| **deep** | adj. | 深的 |
| **breath** | n. | 呼吸 |
| **count** | v. | 数；计算 |
| **feel** | v. | 感觉 |
| **tired** | adj. | 疲劳的 |
| **doctor** | n. | 医生 |
| **medicine** | n. | 药 |
| **rest** | n. | 休息 |

> 另有拓展包 34 词（borrow / umbrella / beautiful / remember …），谐音钩子保留原版。

---

## 12 枚徽章

| 徽章 | 稀有度 | 条件 |
| --- | :-: | --- |
| 初次见面 | 普通 | 第一次学习单词 |
| 第一张卡 | 普通 | 完成第一个单词学习 |
| 发音小能手 | 普通 | 点击发音 10 次 |
| 坚持一天 | 普通 | 连续学习 1 天 |
| 初露锋芒 | 普通 | 掌握 10 个单词 |
| 一周达人 | 稀有 | 连续学习 7 天 |
| 单词新手 | 普通 | 累计学习 50 个单词 |
| 全组通关 | 稀有 | 完成一个卡组一轮 |
| 清晨学习者 | 普通 | 早 7 点前完成学习 |
| 夜读之星 | 普通 | 晚 21 点后完成学习 |
| 单词猎手 | 稀有 | 累计学习 200 个单词 |
| 不倒翁 | 稀有 | 同一单词从「不会」改为「掌握」 |

---

## 技术栈

| 项 | 选择 | 为什么 |
| --- | --- | --- |
| 语言 | TypeScript 5.x | 96 词 × 7 字段的元组，纯 JS 撑不住 |
| 构建 | esbuild（IIFE） | 单文件产物不需要模块系统 |
| 框架 | **无** | 1250 行原生 DOM，省掉 40KB 运行时和一层心智负担 |
| 样式 | 内联 CSS（约 700 行） | 一个文件交付的前提 |
| 图形 | 内联 SVG（徽章/头像/毛线球）+ base64 webp（插画） | 矢量做 UI，位图做场景 |
| 存储 | `localStorage`（`wc_mock_v1` / `wc_day_v1`） | 无后端、无账号 |
| 发音 | `SpeechSynthesis` | 零成本、零上传 |
| 数据层 | 5 个 REST 接口契约，`window.WC_API_BASE` 为空时走 Mock | 留了接真后端的口子 |

---

## 目录结构

```
felt-words/
├─ dist/felt-words.html      # 构建产物（单文件，7.6 MB，直接双击）
├─ src/
│  ├─ main.ts                # 数据层 / 渲染 / 徽章判定 / 庆典队列 / 烟花
│  ├─ art.ts                 # 插画查找、毡牌回退、12 枚徽章 SVG、毛毡头像
│  ├─ words.ts               # PEP 六年级上册 96 词 + 拓展包 34 词
│  ├─ clay.ts                # 126 张插画的 base64 映射（构建时生成，不入库）
│  └─ template.html          # 全部 CSS 与骨架（生成物 #2）
├─ assets/art/*.webp         # 126 张插画素材（500px，q76，3.5 MB）
├─ tools/inline-art.mjs      # 素材 → src/clay.ts（构建第 0 步）
├─ tools/felt.py             # 新图入库：下载 → 去白底 → webp → 写回素材目录
├─ build.mjs                 # typecheck → bundle → inline
└─ docs/screenshots/
```

---

## 已知取舍

- **体积**：4.9 MB 单文件是内联插画的代价（图片 500px / webp q76）。想瘦身可以改成首屏懒解码，或把图抽成外链。
- **发音不评分**：只播放、不判断对错。给小孩做的第一版，先解决"敢开口"。
- **进度不同步**：`localStorage` 是本地的，平板和手机各算各的。
- **词库锁定一套教材**：人教版 PEP 六年级上册。换教材需要重写 `words.ts`（结构很简单，欢迎 PR）。
- **徽章视觉还能更狠**：12 枚已各自不同形制，但轮廓仍可再拉开差距（绶带、金属扣眼、缝姓名带是下一版的方向）。

---

## 路线图

- [ ] 五年级上册 / 下册词库
- [ ] 错词本：连续两次「不会」的词自动进复习队列
- [ ] 家长视角：一周学习报告
- [ ] 插画转 AVIF 或懒解码，把单文件压到 3 MB 以内
- [ ] 徽章 v3：绶带 + 金属扣眼 + 刺绣姓名带

---

## 一点说明

插画是 AI 生成的羊毛毡手作风格图像（seedream），经过去白底、方形统一缩放、webp 压缩后内联。它不完美——有的物件仍不够"形象"——但每一张都是按词义单独写的提示词，不是换色模板。

代码是给一个具体的孩子写的，所以它的取舍都很具体。如果它对你的孩子也管用，点个 ⭐ 让更多家长看到。

<div align="center">

**毛毡单词 · 一元一辅，一点一点，记忆自己长出来**

</div>
