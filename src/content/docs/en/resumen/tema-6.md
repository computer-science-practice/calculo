---
title: 'Topic 6. The derivative'
description: Summary of Calculus topic 6 for revision.
sidebar:
  label: '6. The derivative'
  order: 6
---

## The derivative

- [[tasa-de-variacion-media|Average rate]]: slope of the secant. [[derivada|Derivative]]: its limit,
  $f'(a) = \displaystyle\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$.
- [[recta-tangente|Tangent]]: $y = f(a) + f'(a)(x - a)$. Slope of the normal: $-\dfrac{1}{f'(a)}$.
- [[funcion-derivable|Differentiable]] implies continuous, but not conversely: $|x|$ at $0$. Piecewise: first continuity, then equal one-sided derivatives.

## Rules

| Rule | Formula |
|---|---|
| [[reglas-de-derivacion\|Product]] | $(fg)' = f'g + fg'$ |
| [[reglas-de-derivacion\|Quotient]] | $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$ |
| [[regla-de-la-cadena\|Chain]] | $(f(g(x)))' = f'(g(x)) \cdot g'(x)$ |
| [[derivada-de-la-inversa\|Inverse]] | $(f^{-1})'(f(a)) = \dfrac{1}{f'(a)}$ |
| [[derivacion-logaritmica\|Logarithmic]] | $f(x)^{g(x)}$: take logarithms and differentiate |

| [[tabla-de-derivadas\|Function]] | Derivative | Function | Derivative |
|---|---|---|---|
| $x^r$ | $r x^{r - 1}$ | $\operatorname{sen} x$ | $\cos x$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $\cos x$ | $-\operatorname{sen} x$ |
| $e^x$ | $e^x$ | $\operatorname{tg} x$ | $1 + \operatorname{tg}^2 x$ |
| $b^x$ | $b^x \ln b$ | $\operatorname{arcsen} x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $\operatorname{arctg} x$ | $\dfrac{1}{1 + x^2}$ |
