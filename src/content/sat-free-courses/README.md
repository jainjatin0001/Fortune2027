# Free SAT courses (content)

Lesson content for the free SAT course library at `/sat-prep/free-courses`. Everything a page shows lives in
this folder as typed data; the pages under `src/app/(main)/sat-prep/free-courses/` only render it.

## Layout

```
sat-free-courses/
  README.md            ← this file: structure + originality rules
  types.ts             ← Lesson / Course / Block types (the shape every lesson must follow)
  catalogue.ts         ← sections → courses → lesson outline (order, titles, which skill to practise)
  index.ts             ← helpers the pages use (getCourse, getLesson, lesson counts …)
  math/
    algebra/
      01-linear-equations-in-one-variable.ts
      02-…
  reading-writing/…
  desmos/…
```

- One file per lesson, numbered in course order (`01-`, `02-` …). The number is only for sorting files; the
  URL slug is the `slug` field inside the file.
- A lesson only goes live when its file is imported in `catalogue.ts`. Outline entries without a file show as
  "Coming soon" on the course page and have no lesson page.
- Text fields support inline math with `$…$` (KaTeX) and **bold** with `**…**`. Nothing else is parsed.

## Visuals

Lessons can include drawings, all generated as SVG from data (no image files to manage):

- `graph`: a coordinate plane with functions (`fn: (x) => …`), points, segments, vertical lines, shaded
  inequality regions and labels. Use separate grid steps per axis with `step: [x, y]`.
- `numberLine`: points (open or filled) with shaded rays or intervals.
- `figure`: geometry diagrams (polygons, circles, arcs and sectors, right-angle marks, labels) on a plain canvas.
- `callout`: a tip, Desmos shortcut or note box.

Worked examples and quick-check questions take an optional `visual` (a graph, number line or figure).
Every drawing needs a `caption` that says what the student should notice.

## Adding or editing a lesson

1. Copy an existing lesson file, keep the same shape (TypeScript will flag anything missing).
2. Write the content (see the rules below).
3. In `catalogue.ts`, replace the course's outline entry with the imported lesson.
4. Check every worked example and quick-check answer by hand; a wrong answer on a free lesson costs trust.

## Originality rules (read before writing)

These pages must be our own work. Other prep sites (Aniko, Khan Academy, Kaplan, The Princeton Review,
1600.io, IITian Academy …) were looked at only for how a course library is organised: which topics exist and
in what order. That is the official College Board test specification, which anyone may teach.

- **Never copy or paraphrase** another site's or book's explanations, examples, questions, tables or
  cheat sheets. Write explanations from scratch, in our own voice.
- **Invent every number and scenario** in examples and quick checks. Don't reuse a problem you have seen
  elsewhere with the numbers changed.
- **No official College Board questions** (or the Bluebook practice tests) in lessons.
- Facts, formulas and grammar rules are not anyone's property (e.g. slope = rise/run, a semicolon joins two
  independent clauses). How we explain and illustrate them must be ours.
- SAT® is a trademark of the College Board, which does not endorse this site; the site footer already says
  so. Don't use College Board logos or wording that suggests an affiliation.
- If you are unsure whether something is too close to a source, rewrite it.
