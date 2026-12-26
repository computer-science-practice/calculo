---
title: 'Topic 14. Improper integrals'
description: Summary of Calculus topic 14 for revision.
sidebar:
  label: '14. Improper integrals'
  order: 14
---

## What they are

- [[integral-impropia|Improper integral]]: the interval is infinite or the function is not bounded. It is defined by a limit; if finite, it converges.
- [[partir-integral-impropia|One limit per problem]]: split the integral; it converges only if all the pieces converge.

## Deciding whether they converge

| [[integrales-de-referencia\|Reference]] | Converges if |
|---|---|
| $\int_1^{+\infty} \frac{dx}{x^p}$ | $p > 1$ |
| $\int_0^1 \frac{dx}{x^p}$ | $p < 1$ |
| $\int_0^{+\infty} e^{-kx}dx$ | $k > 0$ |

- [[comparacion-de-integrales|Comparison]], with $0 \leq f \leq g$: if $\int g$ converges, so does $\int f$; if $\int f$ diverges, so does $\int g$.
- [[comparacion-de-integrales|Limit comparison]]: if $\dfrac{f}{g} \to L$ with $0 < L < +\infty$, they behave alike.
- [[convergencia-absoluta-de-integrales|Absolute convergence]]: if $\int |f|$ converges, $\int f$ converges.
