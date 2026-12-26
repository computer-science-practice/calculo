---
title: 'Topic 17. Series'
description: Summary of Calculus topic 17 for revision.
sidebar:
  label: '17. Series'
  order: 17
---

## The basics

- [[serie|Series]]: $\displaystyle\sum_{n=1}^{\infty} a_n = \lim_{N \to \infty} S_N$. It converges if that limit is finite.
- [[condicion-necesaria-de-convergencia|Necessary condition]]: if $a_n$ does not tend to $0$, it diverges. Tending to $0$ is not enough.
- [[serie-geometrica|Geometric]]: with $|r| < 1$, $\dfrac{\text{first term}}{1 - r}$.
- [[serie-armonica|p-series]]: $\displaystyle\sum \frac{1}{n^p}$ converges if and only if $p > 1$.

## Tests

| Test | When to use it |
|---|---|
| [[comparacion-de-series\|Comparison]] | Quotients of powers of $n$, roots |
| [[criterio-del-cociente\|Ratio or root]] | Factorials and powers: $L < 1$ converges, $L > 1$ diverges |
| [[criterio-de-la-integral\|Integral]] | $f$ positive and decreasing that we can integrate |
| [[criterio-de-leibniz\|Leibniz]] | Alternating, with $b_n$ decreasing to $0$ |

- [[convergencia-absoluta-de-series|Absolute convergence]]: if $\sum |a_n|$ converges, so does $\sum a_n$.
- Error in an alternating series: it does not exceed the first term left out.
