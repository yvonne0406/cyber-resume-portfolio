# Yvonne Zhang | AI Product & Data Portfolio

这是张雅雯的个人简历作品集网站，定位为“高级赛博朋克风 + 未来数字身份档案”。页面用于展示 AI 产品、数据产品、业务系统设计、数据分析和后端协作相关经历，适合作为求职链接发送给 HR。

## 技术栈

- React
- Vite
- Tailwind CSS
- CSS Animation
- GitHub Pages
- gh-pages

## 页面模块

- Navbar：导航与系统在线状态
- Hero / Digital Identity：数字身份档案首屏
- Identity：个人介绍与身份标签
- Core Modules：产品、数据、AI、系统能力模块
- Mission Archive：项目档案与职责展开
- Build Protocol：产品工作流程
- Trajectory Log：实习、项目与成长日志
- Signal Station：邮箱、GitHub、简历下载入口
- Footer：系统状态与版权信息

## 本地运行方法

```bash
npm install
npm run dev
```

当前 GitHub Pages base 配置为 `/cyber-resume-portfolio/`，本地开发地址通常是：

```bash
http://localhost:5173/cyber-resume-portfolio/
```

## 构建方法

```bash
npm run build
```

构建产物会生成到 `dist/` 目录。

## GitHub Pages 部署方法

当前项目使用 `gh-pages` 部署方式。

1. 确认项目已经关联 GitHub 仓库。
2. 确认 `package.json` 中的 `homepage` 正确。
3. 确认 `vite.config.js` 中的 `base` 正确。
4. 执行部署命令：

```bash
npm run deploy
```

该命令会先自动执行 `npm run build`，然后将 `dist/` 发布到 GitHub 仓库的 `gh-pages` 分支。

## 如何修改 homepage 和 base

当前假设：

- GitHub 用户名：`your-github-name`
- GitHub 仓库名：`cyber-resume-portfolio`

因此 `package.json` 中为：

```json
"homepage": "https://your-github-name.github.io/cyber-resume-portfolio"
```

`vite.config.js` 中为：

```js
base: '/cyber-resume-portfolio/',
```

如果你的 GitHub 用户名或仓库名发生变化，请同步修改这两个位置。

例如你的用户名是 `yvonnezhang`，仓库名是 `portfolio`，则修改为：

```json
"homepage": "https://yvonnezhang.github.io/portfolio"
```

```js
base: '/portfolio/',
```

## 如何替换个人信息

页面大部分文本和数组数据都集中在：

```bash
src/data/profileData.js
```

你可以在这里修改：

- 姓名与展示名
- 目标岗位
- 邮箱与电话
- GitHub 链接
- Hero 文案
- Identity 介绍
- 技能模块
- 项目经历
- 时间线
- 联系按钮
- Footer 文案

## 如何替换 resume.pdf

简历下载按钮指向：

```bash
/resume.pdf
```

请将真实简历文件放到：

```bash
public/resume.pdf
```

Vite 构建时会将 `public/resume.pdf` 原样复制到最终站点根路径，使按钮可以下载简历。

## 常见问题：部署后页面空白怎么办

通常是 `base` 配置和仓库名不一致导致资源路径错误。

请检查：

1. GitHub 仓库名是否是 `cyber-resume-portfolio`。
2. `vite.config.js` 是否配置为：

```js
base: '/cyber-resume-portfolio/',
```

3. `package.json` 的 `homepage` 是否是：

```json
"homepage": "https://your-github-name.github.io/cyber-resume-portfolio"
```

4. 修改后重新执行：

```bash
npm run deploy
```

如果你把仓库部署为用户主页仓库，例如 `your-github-name.github.io`，则 `base` 通常应改为：

```js
base: '/',
```
