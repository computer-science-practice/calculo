---
title: 'Topic 11. Antiderivatives of rational functions'
description: Summary of Calculus topic 11 for revision.
sidebar:
  label: '11. Antiderivatives of rational functions'
  order: 11
---

## The steps

1. Is the degree at the top greater than or equal to that at the bottom? [[division-antes-de-integrar|Divide]]: $\dfrac{P}{Q} = C + \dfrac{R}{Q}$.
2. Factorise $Q$.
3. Write the sum of [[fracciones-simples|partial fractions]] and find the numbers by giving values to $x$.
4. [[integrar-fracciones-simples|Integrate each piece]].

| Factor | Terms | Antiderivative |
|---|---|---|
| $x - a$ | $\dfrac{A}{x - a}$ | $A\ln \lvert x - a \rvert$ |
| $(x - a)^2$ | $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2}$ | $A\ln \lvert x - a \rvert - \dfrac{B}{x - a}$ |
| No real roots | $\dfrac{Mx + N}{x^2 + px + q}$ | Logarithm and arctangent |

[[completar-cuadrados|Completing the square]]: $x^2 + px + q = (x - r)^2 + k^2$ and $\displaystyle\int \frac{dx}{(x - r)^2 + k^2} = \frac{1}{k}\operatorname{arctg}\frac{x - r}{k} + C$.

[[cambios-que-dan-racionales|Substitutions that lead to a quotient of polynomials]]: $t = e^x$, $t = \sqrt{ax + b}$, $x = t^6$.
