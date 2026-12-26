---
title: 'Tema 16. Progresiones y recurrencias lineales'
description: Resumen del tema 16 de Cálculo para repasar.
sidebar:
  label: '16. Progresiones y recurrencias lineales'
  order: 16
---

## Progresiones

| | [[progresion-aritmetica\|Aritmética]] | [[progresion-geometrica\|Geométrica]] |
|---|---|---|
| Regla | $a_{n+1} = a_n + d$ | $a_{n+1} = r\,a_n$ |
| Término | $a_1 + (n - 1)d$ | $a_1 r^{n-1}$ |
| Suma | $\dfrac{(a_1 + a_n)n}{2}$ | $a_1\dfrac{r^n - 1}{r - 1}$, con $r \neq 1$ |

[[suma-telescopica|Suma telescópica]]: $\displaystyle\sum_{i=1}^{n} (b_{i+1} - b_i) = b_{n+1} - b_1$.

## Recurrencias lineales

- [[recurrencia-de-primer-orden|Primer orden]]: $a_{n+1} = ra_n + b$ da $a_n = c + (a_1 - c)r^{n-1}$, con $c = \dfrac{b}{1 - r}$.
- [[ecuacion-caracteristica|Segundo orden]]: $r^2 = pr + q$. Raíces distintas: $A r_1^n + B r_2^n$. Doble: $(A + Bn)r^n$.
- [[recurrencia-no-homogenea|Con un término añadido]]: la solución sin él más una particular de su misma forma.
- [[recurrencia-de-un-algoritmo|Algoritmos]]: $T(n) = T(n - 1) + n$ crece como $n^2$; $T(n) = 2T\left(\frac{n}{2}\right) + n$, como $n\log_2 n$.
