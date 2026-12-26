---
title: 'Tema 17. Series'
description: Resumen del tema 17 de Cálculo para repasar.
sidebar:
  label: '17. Series'
  order: 17
---

## Lo básico

- [[serie|Serie]]: $\displaystyle\sum_{n=1}^{\infty} a_n = \lim_{N \to \infty} S_N$. Converge si ese límite es finito.
- [[condicion-necesaria-de-convergencia|Condición necesaria]]: si $a_n$ no tiende a $0$, diverge. Que tienda a $0$ no basta.
- [[serie-geometrica|Geométrica]]: con $|r| < 1$, $\dfrac{\text{primer término}}{1 - r}$.
- [[serie-armonica|Serie p]]: $\displaystyle\sum \frac{1}{n^p}$ converge si y solo si $p > 1$.

## Criterios

| Criterio | Cuándo usarlo |
|---|---|
| [[comparacion-de-series\|Comparación]] | Cocientes de potencias de $n$, raíces |
| [[criterio-del-cociente\|Cociente o raíz]] | Factoriales y potencias: $L < 1$ converge, $L > 1$ diverge |
| [[criterio-de-la-integral\|Integral]] | $f$ positiva y decreciente que se sabe integrar |
| [[criterio-de-leibniz\|Leibniz]] | Alternada, con $b_n$ decreciente hacia $0$ |

- [[convergencia-absoluta-de-series|Convergencia absoluta]]: si $\sum |a_n|$ converge, $\sum a_n$ también.
- Error en una alternada: no pasa del primer término que se deja.
