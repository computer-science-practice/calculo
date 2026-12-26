---
title: 'Topic 9. Taylor polynomials and Newton''s method'
description: Summary of Calculus topic 9 for revision.
sidebar:
  label: '9. Taylor polynomials and Newton''s method'
  order: 9
---

## Taylor polynomial

- [[polinomio-de-taylor|Degree $n$ at $a$]]: $P_n(x) = f(a) + f'(a)(x - a) + \dfrac{f''(a)}{2!}(x - a)^2 + \dots + \dfrac{f^{(n)}(a)}{n!}(x - a)^n$.
- [[resto-de-taylor|Error]]: $\lvert R_n(x) \rvert \leq \dfrac{M}{(n + 1)!}\lvert x - a \rvert^{n+1}$, with $M$ the bound of $\lvert f^{(n+1)} \rvert$ between $a$ and $x$.

| Function | [[polinomio-de-maclaurin\|At zero]] |
|---|---|
| $e^x$ | $1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \dots$ |
| $\operatorname{sen} x$ | $x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \dots$ |
| $\cos x$ | $1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} - \dots$ |
| $\ln(1 + x)$ | $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dots$ |
| $\dfrac{1}{1 - x}$ | $1 + x + x^2 + x^3 + \dots$ |

In a $\dfrac{0}{0}$ [[limites-con-taylor|limit]], expand until one term survives at the top and another at the bottom.

## Approximating solutions

| Method | Step | Careful |
|---|---|---|
| [[metodo-de-newton\|Newton]] | $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$ | Very fast, but fails if $f'(x_n) = 0$ or if we start far away |
| [[metodo-de-biseccion\|Bisection]] | Keep the half where the sign changes | Always works; length $\dfrac{b - a}{2^n}$ |
