---
title: 'Tema 6. La derivada'
description: Resumen del tema 6 de Cálculo para repasar.
sidebar:
  label: '6. La derivada'
  order: 6
---

## La derivada

- [[tasa-de-variacion-media|Tasa media]]: pendiente de la secante. [[derivada|Derivada]]: su límite,
  $f'(a) = \displaystyle\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$.
- [[recta-tangente|Tangente]]: $y = f(a) + f'(a)(x - a)$. Pendiente de la normal: $-\dfrac{1}{f'(a)}$.
- [[funcion-derivable|Derivable]] implica continua, pero no al revés: $|x|$ en $0$. A trozos: primero continuidad, luego derivadas laterales iguales.

## Reglas

| Regla | Fórmula |
|---|---|
| [[reglas-de-derivacion\|Producto]] | $(fg)' = f'g + fg'$ |
| [[reglas-de-derivacion\|Cociente]] | $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$ |
| [[regla-de-la-cadena\|Cadena]] | $(f(g(x)))' = f'(g(x)) \cdot g'(x)$ |
| [[derivada-de-la-inversa\|Inversa]] | $(f^{-1})'(f(a)) = \dfrac{1}{f'(a)}$ |
| [[derivacion-logaritmica\|Logarítmica]] | $f(x)^{g(x)}$: tomar logaritmos y derivar |

| [[tabla-de-derivadas\|Función]] | Derivada | Función | Derivada |
|---|---|---|---|
| $x^r$ | $r x^{r - 1}$ | $\operatorname{sen} x$ | $\cos x$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $\cos x$ | $-\operatorname{sen} x$ |
| $e^x$ | $e^x$ | $\operatorname{tg} x$ | $1 + \operatorname{tg}^2 x$ |
| $b^x$ | $b^x \ln b$ | $\operatorname{arcsen} x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $\operatorname{arctg} x$ | $\dfrac{1}{1 + x^2}$ |
