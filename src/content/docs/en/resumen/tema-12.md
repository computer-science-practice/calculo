---
title: 'Topic 12. The Riemann integral and the fundamental theorem of calculus'
description: Summary of Calculus topic 12 for revision.
sidebar:
  label: '12. The Riemann integral and the fundamental theorem of calculus'
  order: 12
---

## Definite integral

- [[sumas-de-riemann|Riemann sum]]: $\displaystyle\sum_{i=1}^{n} f(c_i)\,\Delta x$, with $\Delta x = \dfrac{b - a}{n}$.
- [[integral-definida|Integral]]: the limit of those sums. Area above the axis minus area below it.
- [[valor-medio-de-una-funcion|Mean value]]: $\dfrac{1}{b - a}\displaystyle\int_a^b f$. If $f$ is continuous, it is attained at some point.

| [[propiedades-de-la-integral\|Property]] | Formula |
|---|---|
| Splitting | $\int_a^b f = \int_a^c f + \int_c^b f$ |
| Reversing | $\int_b^a f = -\int_a^b f$ |
| Order | $f \leq g \implies \int_a^b f \leq \int_a^b g$ |
| Symmetry on $[-a, a]$ | Odd: $0$. Even: $2\int_0^a f$ |

## The two theorems

- [[teorema-fundamental-del-calculo|Fundamental theorem]]: if $f$ is continuous, $\left(\displaystyle\int_a^x f(t)\,dt\right)' = f(x)$. With $v(x)$ at the top, $f(v(x))\,v'(x)$.
- [[regla-de-barrow|Barrow's rule]]: $\displaystyle\int_a^b f(x)\,dx = G(b) - G(a)$, with $G' = f$ and $f$ continuous on $[a, b]$.

In a substitution, the limits change too.
