---
title: 'Topic 3. The limit of a function'
description: Summary of Calculus topic 3 for revision.
sidebar:
  label: '3. The limit of a function'
  order: 3
---

## What it is

- [[limite|Limit]]: what $f(x)$ gets close to when $x$ gets close to $a$, without looking at $f(a)$. If it exists, it is unique.
- [[definicion-formal-de-limite|Definition]]: for every $\varepsilon > 0$ there is a $\delta > 0$ such that $0 < |x - a| < \delta$ implies $|f(x) - L| < \varepsilon$. For
  $mx + n$, $\delta = \frac{\varepsilon}{|m|}$ works.
- [[limites-laterales|One-sided]]: the limit exists if and only if both exist and are equal. Check them where the formula changes.

## How to calculate it

1. **Substitute.** If you get a number, that is the limit ([[propiedades-de-los-limites|limit laws]]).
2. If you get [[indeterminacion-cero-cero|$0$ over $0$]]: factorise and cancel, or multiply by the conjugate if there are roots.
3. With sines: $\dfrac{\operatorname{sen} u}{u} \to 1$ if $u \to 0$ ([[limite-del-seno|limit of the sine]]).
4. Something that goes to $0$ times something bounded goes to $0$ ([[teorema-del-sandwich|squeeze]]).

| Limit at $0$ | Value |
|---|---|
| $\dfrac{\operatorname{sen} x}{x}$ | $1$ |
| $\dfrac{\operatorname{tg} x}{x}$ | $1$ |
| $\dfrac{1 - \cos x}{x^2}$ | $\dfrac{1}{2}$ |
| $\dfrac{\operatorname{sen}(ax)}{bx}$ | $\dfrac{a}{b}$ |
