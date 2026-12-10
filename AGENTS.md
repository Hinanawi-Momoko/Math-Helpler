# AGENTS.md — 项目记忆

给以后接手这个仓库的人（或 AI）看的。看完这一页就能上手，不用翻历史。

---

## 一句话

**Math Helpler** 是一个纯静态的个人数学资源站，用 GitHub Pages 托管。没有框架、没有构建步骤、没有依赖包。

## 关键事实

| 项目 | 值 |
|---|---|
| 线上地址 | https://hinanawi-momoko.github.io/Math-Helpler/ |
| 仓库 | https://github.com/Hinanawi-Momoko/Math-Helpler |
| 注意拼写 | 仓库名是 **Helpler**（不是 Helper），线上路径也是 |
| 本地路径 | `G:\momoko`（就是 git 仓库根目录） |
| 分支 / 发布 | `main` 分支根目录 → Pages（`.nojekyll` 关闭 Jekyll 处理） |
| 作者设定 | Hinanawi Momoko，数学系，写实分析/泛函/代数笔记 |

## 结构

```
index.html            首页：hero、讲义、笔记、可视化、闲聊、资源、文件下载、关于、底部照片
all.html              各区块的完整列表（?s=notes|visual|chat|files）
chat.html             闲聊详情页（?f=文件名.md）
assets/style.css      全部样式，颜色/字体在 :root 变量里
assets/lists.js       文件/闲聊列表渲染（首页与 all.html 共用）
assets/md.js          自写的极简 Markdown 渲染器（无 CDN 依赖）
assets/favicon.svg    图标
chat/*.md             闲聊文章，文件名约定 YYYY-MM-DD-标题.md
files/**              可下载文件（PDF、html 等），支持一层子文件夹
publish.bat           一键发布（git add / commit / push）
.nojekyll / .gitattributes
```

## 分页规则

首页每个区块最多 6 条（`LIMIT = 6`，在 index.html 末尾）：

- **笔记 / 可视化 / 讲义**：手写 `<li>`，脚本给第 7 条起加 `is-extra`
  （CSS 隐藏），并在末尾插一条 `…… 查看全部 N 条 →` 指向 `all.html?s=xxx`
- **闲聊 / 文件**：`Lists.renderChat/renderFiles(container, 6)` 直接只渲染 6 条
- **all.html**：标题和静态列表都从 `index.html` 现取（`fetch` + `DOMParser`），
  所以**改首页不需要同步改 all.html**；动态区块直接调 `Lists.renderXxx(container, 0)`
  - 只有**新增一个区块**时才要动 all.html：在 `KNOWN` 里加 `key: '显示名'`，
    再在首页那个 section 的 `.block-head` 里加一个 `all.html?s=key` 链接
  - `all.html?s=files` 会把笔记里链接过的文件也列出来（完整视图，符合预期）

## 页面里的三段 JS 各自做什么

1. **文件下载区**（`#file-list`）：调 GitHub Contents API 读 `files/`，
   顶层文件 + 每个子文件夹一层，按文件夹分组显示，已出现在笔记 `.note-dl`
   链接里的文件会自动去重。
2. **闲聊列表**（`#chat-list`）：读 `chat/` 里的 `.md`，按文件名字典序倒排，
   显示日期 + 文件名去掉日期后的部分。
3. **闲聊正文**（`chat.html`）：按 `?f=` 取文件，用 `assets/md.js` 渲染，
   标题取第一个 `# ` 行，日期取文件名前缀。

两处列表结果都缓存进 `localStorage` 十分钟（`mh-files-v2` / `mh-chat-v1`），
换内容后如果没刷新，等十分钟或清一下站点数据。

## 发布流程

双击 `publish.bat`：

```
git add -A → 有改动就 git commit -m "Update site" → git push origin main
```

- 推送走 **SSH**（`~/.ssh/config` 里把 `github.com` 指向 `ssh.github.com:443`）
- **没有新改动也会执行 push**，用来补推上一次失败的提交
- 失败时窗口会明说「改动已保存在本地，稍后再点一次」

## 踩过的坑（别重复踩）

- **不要用 HTTPS 推**：这台机器到 `github.com:443` 的上传通道会被重置，
  `git push` 卡死或 `Connection was reset`。SSH over 443 是通的。
- **`publish.bat` 只能写 ASCII**：cmd 的代码页（936）会把 UTF-8 中文读乱，
  报一堆 `'le' 不是内部或外部命令`。中文输出一律放在 HTML/README 里。
- **不要把 token 提交进仓库**：曾经用过 classic token 推，已经删了，现在走 SSH。
  私钥在 `C:\Users\hill.DESKTOP-8RJF3T7\.ssh\id_ed25519`，永远不要外传。
- **文件编码**：所有源文件 UTF-8（无 BOM）、换行 LF，`.gitattributes` 已固定。
- **单文件别超过 50 MB**（GitHub 单文件上限 100 MB）。

## 当前待办 / 想法

- `files/visual/cont_proof.html` 还只是个占位，可视化项目没开工
- 笔记目前平铺，想要按年份分组或折叠
- 想加公式渲染（KaTeX）——注意不要依赖被墙的 CDN
- 暗色/亮色目前跟随系统，没有手动切换按钮
- 闲聊列表的标题取自文件名，考虑支持文内 `# 标题`

## 变更记录

- **2026-12-10** 建站：5 个文件 + GitHub Pages；随后加「笔记下载按钮」、
  「文件下载自动列表」、子文件夹支持、闲聊版块、SSH 发布链路。
