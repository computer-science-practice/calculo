---
title: 'Tema 14. Integrales impropias'
description: Resumen del tema 14 de Cálculo para repasar.
sidebar:
  label: '14. Integrales impropias'
  order: 14
---

## Qué son

- [[integral-impropia|Integral impropia]]: el intervalo es infinito o la función no está acotada. Se define con un límite; si es finito, converge.
- [[partir-integral-impropia|Un límite por problema]]: se parte la integral, y converge solo si convergen todos los trozos.

## Decidir si convergen

| [[integrales-de-referencia\|Referencia]] | Converge si |
|---|---|
| $\int_1^{+\infty} \frac{dx}{x^p}$ | $p > 1$ |
| $\int_0^1 \frac{dx}{x^p}$ | $p < 1$ |
| $\int_0^{+\infty} e^{-kx}dx$ | $k > 0$ |

- [[comparacion-de-integrales|Comparación]], con $0 \leq f \leq g$: si $\int g$ converge, $\int f$ también; si $\int f$ diverge, $\int g$ también.
- [[comparacion-de-integrales|Por cociente]]: si $\dfrac{f}{g} \to L$ con $0 < L < +\infty$, se comportan igual.
- [[convergencia-absoluta-de-integrales|Convergencia absoluta]]: si $\int |f|$ converge, $\int f$ converge.
