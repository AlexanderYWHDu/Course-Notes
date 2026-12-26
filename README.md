# Folio · WashU Course Notes

我在 WashU 的课程记录和笔记，包括 CSE 和 ESE 课程、数学和统计基础课，以及我感兴趣的人文社科课程。Astro 在构建时把 Markdown 转成静态页面，KaTeX 排版公式，Shiki 高亮代码。搜索索引在首次输入时加载。收藏、主题、布局保存在当前浏览器。

## 本地运行

使用 Node.js 24 和 npm。第一次运行 `npm ci`，随后运行 `npm run dev`。按终端提示打开本地地址。

- `npm test` 生成网站并检查站内链接、搜索索引和草稿。
- `npm run preview` 预览上一次构建的 dist 目录。

## 添加笔记

在 `src/content/<课程目录>/notes/` 新增 Markdown。可以复制 [写作模板](src/content/ese4170/notes/writing-template.md)，重命名为小写英文短横线文件名，例如 `lecture-03.md`。修改开头的标题和顺序。发布前移除 `draft: true`。

```md
---
title: Gradient descent
order: 3
---

## Motivation

A first step uses $w_1 = w_0 - \eta \nabla L(w_0)$.
```

用 `$...$` 和 `$$...$$` 写行内或独立公式。代码用带语言名的围栏。例题解答可用模板里的 details 折叠块。图片可以放在 `public/images/`，使用 `![图示](/images/plot.svg)` 引用。

## 添加课程

复制 [课程指南](src/content/ese4170/guide.md) 到 `src/content/ese3510/guide.md` 这样的新目录。课程目录名决定网址和收藏标识。调整 code、title、summary 和 order，替换正文与关联课程。院系取自课程代码空格前的部分，同一院系共用一种颜色，新院系的颜色加在 [site.css](src/styles/site.css) 的 `data-dept` 规则里，没加时显示灰蓝色。首页先列 CSE、ESE、MATH、SDS，其余院系按字母排列，院系内按 `order` 排序。art 可选 network、bell、tree、cube、sets、scatter。

用 `category: Foundational`、`category: Upper-level` 或 `category: Humanities & social sciences` 指定课程分类，也可以同时填写两类，见 [PHIL 3100](src/content/phil3100/guide.md)。图示另有 brain、plato、mind、language、heap、matrix、numbers、intervals、market、cycle、scales 可选。用必填字段 `term: Fall 2026` 标注修读学期。课程大纲用二级标题 `Reading calendar` 或 `Course calendar` 标记课表入口，只有大纲的课程无需创建 notes 文件夹。原始资料和脱敏 PDF 仅保存在本地 `private/` 下，不放入公开站点。

[学期页面](src/pages/semesters.astro) 按 `term` 自动列出所有课程。还没有大纲的课程写在 [semesters.ts](src/lib/semesters.ts) 的 `unpublished` 里，页面上不带链接，添加同代码的大纲后自动换成链接。

大纲中的教师信息统一写作 `**Professor: 姓名**`。笔记可用 `section` 分组，组内按 `order` 排序。`section` 写成 `Unit 2 · Sleep` 这种“前缀 · 名称”时，前缀相同的分组会在侧栏归到同一个小标题下。长文由 Markdown 标题生成页内目录，参考 [PSYCH 1000](src/content/psych1000/guide.md)。[SDS 4010](src/content/sds4010/notes/lecture-map.md) 的 18 章笔记另附 40 讲索引。[ESE 4170](src/content/ese4170/notes/module-guide.md) 按 9 个模块组织 16 篇笔记，另附计算指南及自测题。

**仓库公开。** draft 只隐藏网页和搜索条目，GitHub 仍能看到已提交的源文件。个人草稿可以放在已忽略的 `private/` 下。public 里的文件会全部发布。

## 部署

Vercel 构建命令为 `npm run build`，输出目录为 `dist`，无需数据库或密钥。连接 GitHub 后，推送 main 会更新生产站点。在提交前运行测试并检查 Git 暂存区。
