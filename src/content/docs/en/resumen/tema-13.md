---
title: 'Topic 13. Areas, volumes and numerical integration'
description: Summary of Calculus topic 13 for revision.
sidebar:
  label: '13. Areas, volumes and numerical integration'
  order: 13
---

## Areas and volumes

| What | Formula |
|---|---|
| [[area-entre-curvas\|Area between curves]] | $\int_a^b (\text{upper} - \text{lower})\,dx$ on each piece |
| [[volumen-por-secciones\|By cross-sections]] | $\int_a^b A(x)\,dx$ |
| [[volumen-de-revolucion\|Discs, X axis]] | $\pi\int_a^b f^2\,dx$ |
| [[volumen-de-revolucion\|Washers, X axis]] | $\pi\int_a^b (f^2 - g^2)\,dx$ |
| [[metodo-de-las-capas\|Shells, Y axis]] | $2\pi\int_a^b x f(x)\,dx$ |

## Numerical integration

With $h = \dfrac{b - a}{n}$:

- [[regla-del-trapecio|Trapezoidal rule]]: $T_n = \dfrac{h}{2}(y_0 + 2y_1 + \dots + 2y_{n-1} + y_n)$.
- [[regla-de-simpson|Simpson's rule]], with $n$ even: $S_n = \dfrac{h}{3}(y_0 + 4y_1 + 2y_2 + \dots + 4y_{n-1} + y_n)$.
- [[error-de-integracion-numerica|Errors]]: $|E_T| \leq \dfrac{(b - a)^3}{12n^2}M_2$ and $|E_S| \leq \dfrac{(b - a)^5}{180n^4}M_4$.
