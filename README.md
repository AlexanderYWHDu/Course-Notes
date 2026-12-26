# Folio · WashU Course Notes

My course record and notes at WashU, covering CSE and ESE courses, foundational math and statistics, and the humanities and social science classes that interest me.

Astro builds the Markdown into static pages, KaTeX typesets the math and Shiki highlights the code. The search index loads the first time someone types in the search box. Saved courses, theme and layout are stored in the browser.

## Run locally

You need Node.js 24 and npm. Run `npm ci` once, then `npm run dev`, and open the local address shown in the terminal.

- `npm test` builds the site and checks internal links, the search index and drafts.
- `npm run preview` serves the last build from `dist`.

## Add a note

Create a Markdown file in `src/content/<course>/notes/`. You can copy the [writing template](src/content/ese4170/notes/writing-template.md). Name the file in lowercase English with hyphens, such as `lecture-03.md`, then set its title and order. Remove `draft: true` when it is ready to publish.

```md
---
title: Gradient descent
order: 3
---

## Motivation

A first step uses $w_1 = w_0 - \eta \nabla L(w_0)$.
```

- **Math.** Use `$...$` for inline formulas and `$$...$$` for display formulas.
- **Code.** Use fenced blocks with a language name.
- **Solutions.** Use the collapsible `details` block from the template.
- **Images.** Put them in `public/images/` and reference them as `![Plot](/images/plot.svg)`.
- **Sections.** Set `section` to group notes. Notes within a section are sorted by `order`. When several sections share a prefix, as in `Unit 2 · Sleep`, the sidebar places them under one heading.

The headings of a page form its table of contents.

## Add a course

Copy an existing [course guide](src/content/ese4170/guide.md) into a new folder, such as `src/content/ese3510/guide.md`. The folder name sets the URL and identifies saved courses. Replace the body and update these fields:

| Field | Purpose |
| --- | --- |
| `code` | Course code. The part before the space is the department. |
| `title`, `summary` | Shown at the top of the course page. The title also appears on the course card. |
| `term` | Required. The semester taken, such as `Fall 2026`. |
| `category` | One category or a list of them, as in [PHIL 3100](src/content/phil3100/guide.md). |
| `order` | Position among courses in the same department. |
| `art` | Illustration: `network`, `bell`, `tree`, `cube`, `sets`, `scatter`, `brain`, `plato`, `mind`, `language`, `heap`, `matrix`, `numbers`, `intervals`, `market`, `cycle` or `scales`. |

In the body:

- Write each instructor as `**Professor: Name**`.
- Name the schedule section `Reading calendar` or `Course calendar`. The page links to it from the top.
- A course with only a syllabus does not need a `notes` folder.

### Where courses appear

- **Home page.** CSE, ESE, MATH and SDS come first, followed by the other departments in alphabetical order.
- **Colors.** Courses in a department share a color, set by the `data-dept` rules in [site.css](src/styles/site.css). A department without a rule is shown in blue-gray.
- **Categories.** [categories.ts](src/lib/categories.ts) holds the available values and their menu order. Categories without courses still appear in the menu.
- **Semesters.** The [semesters page](src/pages/semesters.astro) lists every course by `term`. Courses without a syllabus go in the `unpublished` list in [semesters.ts](src/lib/semesters.ts) and appear without a link. Adding a guide with the same code turns the entry into a link.

### Examples

- [PSYCH 1000](src/content/psych1000/guide.md) groups its notes by unit and topic.
- [SDS 4010](src/content/sds4010/notes/lecture-map.md) has 18 chapters and a map of 40 lectures.
- [ESE 4170](src/content/ese4170/notes/module-guide.md) arranges 16 notes in 9 modules, with a calculation guide and practice questions.

## Privacy

**This repository is public.** `draft` only hides a page from the site and its search. Committed source files are still visible on GitHub, and everything in `public/` is published.

Keep personal drafts, original course materials and redacted PDFs in `private/`, which Git ignores.

## Deployment

Vercel runs `npm run build` and serves `dist`. No database or secrets are needed. Once the project is connected to GitHub, each push to `main` updates the live site. Run the tests and review the staged files before committing.
