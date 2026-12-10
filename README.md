# Math Helpler

> Some math resources — 数学笔记、习题与札记。

一个极简的静态站点，托管在 GitHub Pages 上。没有构建步骤、没有依赖、没有框架：
只有 `index.html` 和一份 `assets/style.css`。

线上地址（开启 Pages 后生效）：

**https://hinanawi-momoko.github.io/Math-Helpler/**

---

## 怎么改内容

只需要会改文字，不需要懂编程。

**改名字 / 一句话介绍 / 链接** → 打开 `index.html`，找到：

```html
<h1>Hinanawi Momoko</h1>
```

把里面的名字换成你的，下面的 `lede` 段落是介绍，`.links` 里是链接（GitHub、邮箱）。

**加一条笔记** → 找到 `<ol class="note-list">`，复制一整段 `<li>…</li>`，
改年份和标题，把它放到合适的位置：

```html
<li>
  <span class="note-year">2026</span>
  <span class="note-title">笔记标题写在这里</span>
  <span class="tag draft">草稿</span>   <!-- 也可以删掉这行 -->
</li>
```

**改配色 / 字体** → 打开 `assets/style.css`，最上面 `:root { … }` 里全是变量，
比如 `--accent` 是强调色（现在是一个 GitHub 蓝），`--max` 是正文最大宽度。

---

## 结构

```
index.html          首页（全部内容都在这一个文件里）
assets/style.css    样式
assets/favicon.svg  浏览器标签页上的小图标
.nojekyll           告诉 GitHub Pages 别用 Jekyll 处理，直接原样发布
```

---

## 发布到 GitHub Pages（两种方式，选一种）

### A. 网页上点几下（不用装任何东西）

1. 打开仓库 → **Settings** → 左侧 **Pages**
2. **Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)`，点 **Save**
4. 等 1–2 分钟，刷新页面，顶部会出现网址：
   `https://hinanawi-momoko.github.io/Math-Helpler/`

### B. 用命令行

```bash
git clone https://github.com/Hinanawi-Momoko/Math-Helpler.git
cd Math-Helpler
# 把本目录的文件复制进去
git add -A
git commit -m "Add minimal site for GitHub Pages"
git push
```

然后做上面 A 的第 2–4 步。

---

## 许可

除非特别说明，内容采用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。
