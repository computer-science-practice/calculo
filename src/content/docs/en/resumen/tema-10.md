---
title: 'Topic 10. Antiderivatives'
description: Summary of Calculus topic 10 for revision.
sidebar:
  label: '10. Antiderivatives'
  order: 10
---

## Antiderivatives

$\displaystyle\int f(x)\,dx = F(x) + C$ if $F'(x) = f(x)$ ([[primitiva|antiderivative]]). The [[tabla-de-primitivas|table]] is that of derivatives read backwards:

| $f$ | $\int f$ | $f$ | $\int f$ |
|---|---|---|---|
| $x^n$ | $\dfrac{x^{n+1}}{n + 1}$ | $\dfrac{1}{x}$ | $\ln \lvert x \rvert$ |
| $e^x$ | $e^x$ | $\cos x$ | $\operatorname{sen} x$ |
| $\operatorname{sen} x$ | $-\cos x$ | $\dfrac{1}{\cos^2 x}$ | $\operatorname{tg} x$ |
| $\dfrac{1}{1 + x^2}$ | $\operatorname{arctg} x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $\operatorname{arcsen} x$ |

## Methods

| Method | When | How |
|---|---|---|
| [[primitivas-casi-inmediatas\|Almost immediate]] | The derivative of the inside is next to it | $\int f(u)\,u'\,dx = F(u) + C$ |
| [[integracion-por-partes\|By parts]] | Product of two types; $\ln x$ or an inverse trigonometric function alone | $\int u\,dv = uv - \int v\,du$ |
| [[cambio-de-variable\|Substitution]] | A root or $e^x$ is in the way | Change $dx$ too, and undo the substitution |
| [[integrales-trigonometricas\|Sines and cosines]] | $\operatorname{sen}^m x \cos^n x$ | Odd: take out one factor. Even: double angle |

When finished, differentiate the result.
