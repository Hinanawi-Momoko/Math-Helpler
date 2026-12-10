# Math Helpler

> Some math resources — 数学笔记、习题与札记。

线上地址：**https://hinanawi-momoko.github.io/Math-Helpler/**

极简静态站，没有框架、没有构建步骤：`index.html` + 一份 `assets/style.css` + 一个 `files/` 文件夹。

---

## 一、日常更新：改完双击 `publish.bat`

整个流程就三步：

1. 改 `index.html` 里的文字（记事本、VS Code 都行），**保存**
2. 双击 `publish.bat`
3. 等 1 分钟 → 刷新网页

`publish.bat` 会自动做三件事：把改动记进 git、提交、推到 GitHub。
推送成功后 GitHub Pages 会自动重新构建，通常 30 秒到 1 分钟生效。

> **不需要登录、不需要 token**：本机已配好 SSH 密钥（`C:\Users\<你>\.ssh\id_ed25519`），
> `publish.bat` 直接就能推。换一台电脑用时，把公钥加到 GitHub 的
> Settings → SSH and GPG keys 即可。

---

## 二、加下载文件：丢进 `files/` 文件夹

1. 把 PDF / 讲义 / 压缩包复制到 `G:\momoko\files\`
2. 双击 `publish.bat`
3. 刷新网页 →「文件下载」区块会自动列出这个文件（名字、大小、下载按钮）

网页上的列表是**自动生成**的：页面用 GitHub 接口读取 `files/` 目录内容，
所以你不需要改任何 HTML。删掉文件、改名也一样，发布后自动同步。

支持任意类型（`.pdf` `.tex` `.zip` `.md` …），中文文件名也没问题。
文件名以 `.` 开头的（例如 `.gitkeep`）不会显示。

**可以建子文件夹分类**，例如：

```
files/
├── ode.pdf
├── 代数二/
│   ├── lec01-group.pdf
│   └── lec02-rings.pdf
└── 实分析/
    └── Folland-第1章.pdf
```

网页会按文件夹分组显示（`代数二/`、`实分析/` 各占一组）。
注意只支持**一层**子文件夹：`files/a/b/c.pdf` 这样的多层不会显示。

小提示：单个文件建议不超过 50 MB（GitHub 单文件限制 100 MB，仓库建议 1 GB 以内）。
大文件更适合放网盘，这里放链接。

---

## 三、写闲聊（markdown）

1. 在 `chat/` 文件夹里新建一个文件，命名成 `日期-标题.md`，例如 `2026-12-12-想不明白.md`
2. 里面用 markdown 随便写：`# 标题`、`**粗体**`、`- 列表`、`> 引用`、```` ``` ```` 代码块都支持
3. 双击 `publish.bat`

首页「闲聊」区会自动出现这一条，点进去是独立页面（不是下载）。
列表里显示的名字 = 文件名去掉日期前缀，日期取文件名开头。

正文里第一个 `# ` 会变成浏览器标签页标题。

## 四、改内容

**名字 / 一句话介绍 / 链接** → `index.html` 里找：

```html
<h1>Hinanawi Momoko</h1>
```

下面 `class="lede"` 那段是介绍；`class="links"` 里是 GitHub、仓库、邮箱三个链接。

**加一条笔记（带下载按钮）** → 找 `<ol class="note-list">`，复制一整段 `<li>…</li>`：

```html
<li>
  <span class="note-year">2026</span>
  <span class="note-title"><a href="files/ode.pdf">常微分方程讲义</a></span>
  <a class="note-dl" href="files/ode.pdf" download title="下载 PDF">PDF ↓</a>
</li>
```

右边那个 `PDF ↓` 就是下载按钮。没有文件的笔记，把最后一行换成状态标签即可：

```html
<span class="tag draft">草稿</span>
```

> 笔记里链接过的文件，会自动从下面的「文件下载」列表里去掉，不会重复出现。

**改配色 / 字体 / 宽度** → `assets/style.css` 最上面的 `:root { … }`，
例如 `--accent` 是强调色，`--max` 是正文最大宽度。

**在页面最下面放张照片** → 把图片放进 `assets/`，命名成 `fumo.jpg`
（`.jpeg` `.png` `.webp` `.gif` 也都认，自动挑一个能用的），双击 `publish.bat`。
没有图的时候这一块**自动隐藏**，不会出现破图。想换文案就改 `index.html` 里
`class="fumo-cap"` 那一行。

---

## 五、文件结构

```
index.html          首页（内容都在这一个文件里）
all.html            各区块的「全部」页（?s=notes / visual / chat / files）
chat.html           闲聊详情页
chat/               闲聊 markdown 文章（YYYY-MM-DD-标题.md）
assets/style.css    样式
assets/lists.js     文件/闲聊列表渲染（首页和「全部」页共用）
assets/md.js        markdown 渲染（自写，无外部依赖）
assets/favicon.svg  标签页图标
files/              放可下载的文件（自动出现在网页上）
publish.bat         双击发布
AGENTS.md           项目记忆：给以后的自己/AI 看的交接说明
.nojekyll           告诉 GitHub Pages 原样发布，不要用 Jekyll 处理
```

> **首页每个区块最多显示 6 条**，超出的收成「…… 查看全部 N 条 →」，
> 点进去是 `all.html` 的完整列表。这个 6 是脚本里的 `LIMIT`，想改就搜 `LIMIT = 6`。

---

## 六、出问题时

- **双击后说 failed**：多半是网络抖动（这台机器到 GitHub 的上传通道偶尔被重置），
  等一两分钟再双击一次；仍失败就在窗口里看提示
- **改了网页没变化**：GitHub 构建有延迟，等 1 分钟；还不行按 `Ctrl + F5` 强制刷新
- **文件列表没更新**：列表有 10 分钟本地缓存，等一下或换个浏览器标签页再看

---

## 许可

除非特别说明，内容采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。
