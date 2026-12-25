---
title: 'Tema 11. Primitivas de funciones racionales'
description: Resumen del tema 11 de Cálculo para repasar.
sidebar:
  label: '11. Primitivas de funciones racionales'
  order: 11
---

## Los pasos

1. ¿El grado de arriba es mayor o igual que el de abajo? [[division-antes-de-integrar|Dividir]]: $\dfrac{P}{Q} = C + \dfrac{R}{Q}$.
2. Factorizar $Q$.
3. Escribir la suma de [[fracciones-simples|fracciones simples]] y hallar los números dando valores a $x$.
4. [[integrar-fracciones-simples|Integrar cada trozo]].

| Factor | Sumandos | Primitiva |
|---|---|---|
| $x - a$ | $\dfrac{A}{x - a}$ | $A\ln \lvert x - a \rvert$ |
| $(x - a)^2$ | $\dfrac{A}{x - a} + \dfrac{B}{(x - a)^2}$ | $A\ln \lvert x - a \rvert - \dfrac{B}{x - a}$ |
| Sin raíces reales | $\dfrac{Mx + N}{x^2 + px + q}$ | Logaritmo y arcotangente |

[[completar-cuadrados|Completar cuadrados]]: $x^2 + px + q = (x - r)^2 + k^2$ y $\displaystyle\int \frac{dx}{(x - r)^2 + k^2} = \frac{1}{k}\operatorname{arctg}\frac{x - r}{k} + C$.

[[cambios-que-dan-racionales|Cambios que llevan a un cociente de polinomios]]: $t = e^x$, $t = \sqrt{ax + b}$, $x = t^6$.
