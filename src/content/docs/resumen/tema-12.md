---
title: 'Tema 12. La integral de Riemann y el teorema fundamental del cálculo'
description: Resumen del tema 12 de Cálculo para repasar.
sidebar:
  label: '12. La integral de Riemann y el teorema fundamental del cálculo'
  order: 12
---

## Integral definida

- [[sumas-de-riemann|Suma de Riemann]]: $\displaystyle\sum_{i=1}^{n} f(c_i)\,\Delta x$, con $\Delta x = \dfrac{b - a}{n}$.
- [[integral-definida|Integral]]: el límite de esas sumas. Área por encima del eje menos área por debajo.
- [[valor-medio-de-una-funcion|Valor medio]]: $\dfrac{1}{b - a}\displaystyle\int_a^b f$. Si $f$ es continua, se alcanza en algún punto.

| [[propiedades-de-la-integral\|Propiedad]] | Fórmula |
|---|---|
| Partir | $\int_a^b f = \int_a^c f + \int_c^b f$ |
| Dar la vuelta | $\int_b^a f = -\int_a^b f$ |
| Orden | $f \leq g \implies \int_a^b f \leq \int_a^b g$ |
| Simetría en $[-a, a]$ | Impar: $0$. Par: $2\int_0^a f$ |

## Los dos teoremas

- [[teorema-fundamental-del-calculo|Teorema fundamental]]: si $f$ es continua, $\left(\displaystyle\int_a^x f(t)\,dt\right)' = f(x)$. Con $v(x)$ arriba, $f(v(x))\,v'(x)$.
- [[regla-de-barrow|Regla de Barrow]]: $\displaystyle\int_a^b f(x)\,dx = G(b) - G(a)$, con $G' = f$ y $f$ continua en $[a, b]$.

En un cambio de variable se cambian también los límites.
