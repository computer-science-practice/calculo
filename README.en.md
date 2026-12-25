# Calculus

The Calculus course of **Computer Science Practice**, a project with study material for the Computer
Engineering degree. It covers single-variable calculus, from the real numbers to series. The content
follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/calculo/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with worked examples, graphs and proofs. |
| Concepts | One card per concept: definitions, theorems, methods… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | About 140 per topic (70 in the first two), at three levels, with hints and instant marking, and an exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Seventeen topics in four blocks:

**Functions and limits**

1. [The real numbers](https://computer-science-practice.github.io/calculo/en/temario/tema-1/)
2. [Functions](https://computer-science-practice.github.io/calculo/en/temario/tema-2/)
3. [The limit of a function](https://computer-science-practice.github.io/calculo/en/temario/tema-3/)
4. [Infinite limits, indeterminate forms and asymptotes](https://computer-science-practice.github.io/calculo/en/temario/tema-4/)
5. [Continuity](https://computer-science-practice.github.io/calculo/en/temario/tema-5/)

**Derivatives**

6. [The derivative](https://computer-science-practice.github.io/calculo/en/temario/tema-6/)
7. [Mean value theorem and L'Hôpital's rule](https://computer-science-practice.github.io/calculo/en/temario/tema-7/)
8. [Extrema, optimisation and curve sketching](https://computer-science-practice.github.io/calculo/en/temario/tema-8/)
9. [Taylor polynomials and Newton's method](https://computer-science-practice.github.io/calculo/en/temario/tema-9/)

**Integrals**

10. [Antiderivatives](https://computer-science-practice.github.io/calculo/en/temario/tema-10/)
11. [Antiderivatives of rational functions](https://computer-science-practice.github.io/calculo/en/temario/tema-11/)
12. [The Riemann integral and the fundamental theorem of calculus](https://computer-science-practice.github.io/calculo/en/temario/tema-12/)
13. [Areas, volumes and numerical integration](https://computer-science-practice.github.io/calculo/en/temario/tema-13/)
14. [Improper integrals](https://computer-science-practice.github.io/calculo/en/temario/tema-14/)

**Sequences and series**

15. [Sequences and their limits](https://computer-science-practice.github.io/calculo/en/temario/tema-15/)
16. [Progressions and linear recurrences](https://computer-science-practice.github.io/calculo/en/temario/tema-16/)
17. [Series](https://computer-science-practice.github.io/calculo/en/temario/tema-17/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

Formulas are written in LaTeX between dollar signs (`$x^2$`, or `$$ … $$` as a separate block), and
graphs are drawn at build time from their functions. The shared configuration, header, footer and
deployment come from the shared [toolkit](https://github.com/computer-science-practice/toolkit)
repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
