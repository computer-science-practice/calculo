---
title: 'Topic 5. Continuity'
description: Summary of Calculus topic 5 for revision.
sidebar:
  label: '5. Continuity'
  order: 5
---

## Continuity

- [[continuidad|Continuous at $a$]]: $\displaystyle\lim_{x \to a} f(x) = f(a)$. The value exists, the limit exists and they agree.
- [[operaciones-con-continuas|Elementary functions]] are continuous on their domain: check only where the formula changes and where a point is missing.

| Discontinuity | How to recognise it |
|---|---|
| [[discontinuidad-evitable\|Removable]] | The limit is a number, different from $f(a)$ or with no $f(a)$ |
| [[discontinuidad-de-salto\|Jump]] | Finite and different one-sided limits |
| [[discontinuidad-esencial\|Essential]] | Some one-sided limit is infinite or does not exist |

## Theorems on $[a, b]$ with $f$ continuous

- [[teorema-de-bolzano|Bolzano]]: different signs at the ends, at least one solution of $f(x) = 0$ inside.
- [[teorema-de-los-valores-intermedios|Intermediate values]]: it takes every value between $f(a)$ and $f(b)$. For $f(x) = g(x)$, study the difference.
- [[teorema-de-weierstrass|Weierstrass]]: it attains a maximum and a minimum.

## Bisection

[[metodo-de-biseccion|Halve the interval]] and keep the side where the sign changes. After $n$ steps, the interval measures $\dfrac{b - a}{2^n}$.
