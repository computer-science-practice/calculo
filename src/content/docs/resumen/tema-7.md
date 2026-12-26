---
title: 'Tema 7. Teorema del valor medio y regla de L''Hôpital'
description: Resumen del tema 7 de Cálculo para repasar.
sidebar:
  label: '7. Teorema del valor medio y regla de L''Hôpital'
  order: 7
---

## Teoremas

Con $f$ continua en $[a, b]$ y derivable en $(a, b)$:

- [[teorema-de-rolle|Rolle]]: si $f(a) = f(b)$, hay un $c$ dentro con $f'(c) = 0$.
- [[teorema-del-valor-medio|Valor medio]]: hay un $c$ dentro con $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.

| Consecuencia | Qué dice |
|---|---|
| [[derivada-nula-en-un-intervalo\|Derivada nula]] | $f' = 0$ en un intervalo: $f$ constante. $f' = g'$: se diferencian en un número |
| [[acotar-con-la-derivada\|Cota]] | $\lvert f' \rvert \leq M$ implica $\lvert f(b) - f(a) \rvert \leq M \lvert b - a \rvert$ |
| [[numero-de-soluciones\|Número de soluciones]] | Entre dos ceros de $f$ hay uno de $f'$ |

Exactamente una solución: Bolzano (hay alguna) y $f' \neq 0$ (no hay más).

## Regla de L'Hôpital

1. Comprobar que sale $\dfrac{0}{0}$ o $\dfrac{\infty}{\infty}$.
2. [[regla-de-lhopital|Derivar por separado]] arriba y abajo, y volver a mirar el límite.
3. Repetir si sigue la indeterminación.

| [[indeterminaciones-sin-cociente\|Otra forma]] | Antes |
|---|---|
| $0 \cdot \infty$ | Pasar un factor al denominador |
| $\infty - \infty$ | Restar las fracciones |
| $1^\infty$, $\ 0^0$, $\ \infty^0$ | Límite $L$ del logaritmo; resultado, $e^L$ |
