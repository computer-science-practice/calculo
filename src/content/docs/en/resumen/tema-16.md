---
title: 'Topic 16. Progressions and linear recurrences'
description: Summary of Calculus topic 16 for revision.
sidebar:
  label: '16. Progressions and linear recurrences'
  order: 16
---

## Progressions

| | [[progresion-aritmetica\|Arithmetic]] | [[progresion-geometrica\|Geometric]] |
|---|---|---|
| Rule | $a_{n+1} = a_n + d$ | $a_{n+1} = r\,a_n$ |
| Term | $a_1 + (n - 1)d$ | $a_1 r^{n-1}$ |
| Sum | $\dfrac{(a_1 + a_n)n}{2}$ | $a_1\dfrac{r^n - 1}{r - 1}$, with $r \neq 1$ |

[[suma-telescopica|Telescoping sum]]: $\displaystyle\sum_{i=1}^{n} (b_{i+1} - b_i) = b_{n+1} - b_1$.

## Linear recurrences

- [[recurrencia-de-primer-orden|First order]]: $a_{n+1} = ra_n + b$ gives $a_n = c + (a_1 - c)r^{n-1}$, with $c = \dfrac{b}{1 - r}$.
- [[ecuacion-caracteristica|Second order]]: $r^2 = pr + q$. Different roots: $A r_1^n + B r_2^n$. Double: $(A + Bn)r^n$.
- [[recurrencia-no-homogenea|With an added term]]: the solution without it plus a particular one of the same form.
- [[recurrencia-de-un-algoritmo|Algorithms]]: $T(n) = T(n - 1) + n$ grows like $n^2$; $T(n) = 2T\left(\frac{n}{2}\right) + n$, like $n\log_2 n$.
