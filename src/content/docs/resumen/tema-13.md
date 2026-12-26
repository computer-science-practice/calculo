---
title: 'Tema 13. Áreas, volúmenes e integración numérica'
description: Resumen del tema 13 de Cálculo para repasar.
sidebar:
  label: '13. Áreas, volúmenes e integración numérica'
  order: 13
---

## Áreas y volúmenes

| Qué | Fórmula |
|---|---|
| [[area-entre-curvas\|Área entre curvas]] | $\int_a^b (\text{arriba} - \text{abajo})\,dx$ en cada trozo |
| [[volumen-por-secciones\|Por secciones]] | $\int_a^b A(x)\,dx$ |
| [[volumen-de-revolucion\|Discos, eje X]] | $\pi\int_a^b f^2\,dx$ |
| [[volumen-de-revolucion\|Arandelas, eje X]] | $\pi\int_a^b (f^2 - g^2)\,dx$ |
| [[metodo-de-las-capas\|Capas, eje Y]] | $2\pi\int_a^b x f(x)\,dx$ |

## Integración numérica

Con $h = \dfrac{b - a}{n}$:

- [[regla-del-trapecio|Trapecio]]: $T_n = \dfrac{h}{2}(y_0 + 2y_1 + \dots + 2y_{n-1} + y_n)$.
- [[regla-de-simpson|Simpson]], con $n$ par: $S_n = \dfrac{h}{3}(y_0 + 4y_1 + 2y_2 + \dots + 4y_{n-1} + y_n)$.
- [[error-de-integracion-numerica|Errores]]: $|E_T| \leq \dfrac{(b - a)^3}{12n^2}M_2$ y $|E_S| \leq \dfrac{(b - a)^5}{180n^4}M_4$.
