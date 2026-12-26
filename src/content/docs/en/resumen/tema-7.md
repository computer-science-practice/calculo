---
title: 'Topic 7. Mean value theorem and L''Hôpital''s rule'
description: Summary of Calculus topic 7 for revision.
sidebar:
  label: '7. Mean value theorem and L''Hôpital''s rule'
  order: 7
---

## Theorems

With $f$ continuous on $[a, b]$ and differentiable on $(a, b)$:

- [[teorema-de-rolle|Rolle]]: if $f(a) = f(b)$, there is a $c$ inside with $f'(c) = 0$.
- [[teorema-del-valor-medio|Mean value]]: there is a $c$ inside with $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.

| Consequence | What it says |
|---|---|
| [[derivada-nula-en-un-intervalo\|Zero derivative]] | $f' = 0$ on an interval: $f$ constant. $f' = g'$: they differ by a number |
| [[acotar-con-la-derivada\|Bound]] | $\lvert f' \rvert \leq M$ implies $\lvert f(b) - f(a) \rvert \leq M \lvert b - a \rvert$ |
| [[numero-de-soluciones\|Number of solutions]] | Between two zeros of $f$ there is one of $f'$ |

Exactly one solution: Bolzano (there is one) and $f' \neq 0$ (there are no more).

## L'Hôpital's rule

1. Check that we get $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$.
2. [[regla-de-lhopital|Differentiate separately]] top and bottom, and look at the limit again.
3. Repeat if the indeterminate form remains.

| [[indeterminaciones-sin-cociente\|Other form]] | First |
|---|---|
| $0 \cdot \infty$ | Move one factor to the denominator |
| $\infty - \infty$ | Subtract the fractions |
| $1^\infty$, $\ 0^0$, $\ \infty^0$ | Limit $L$ of the logarithm; result, $e^L$ |
