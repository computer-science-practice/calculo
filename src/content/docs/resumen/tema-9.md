---
title: 'Tema 9. Polinomio de Taylor y método de Newton'
description: Resumen del tema 9 de Cálculo para repasar.
sidebar:
  label: '9. Polinomio de Taylor y método de Newton'
  order: 9
---

## Polinomio de Taylor

- [[polinomio-de-taylor|Grado $n$ en $a$]]: $P_n(x) = f(a) + f'(a)(x - a) + \dfrac{f''(a)}{2!}(x - a)^2 + \dots + \dfrac{f^{(n)}(a)}{n!}(x - a)^n$.
- [[resto-de-taylor|Error]]: $\lvert R_n(x) \rvert \leq \dfrac{M}{(n + 1)!}\lvert x - a \rvert^{n+1}$, con $M$ la cota de $\lvert f^{(n+1)} \rvert$ entre $a$ y $x$.

| Función | [[polinomio-de-maclaurin\|En cero]] |
|---|---|
| $e^x$ | $1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \dots$ |
| $\operatorname{sen} x$ | $x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \dots$ |
| $\cos x$ | $1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} - \dots$ |
| $\ln(1 + x)$ | $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dots$ |
| $\dfrac{1}{1 - x}$ | $1 + x + x^2 + x^3 + \dots$ |

En un [[limites-con-taylor|límite]] $\dfrac{0}{0}$ se desarrolla hasta que quede un término sin anular arriba y otro abajo.

## Aproximar soluciones

| Método | Paso | Cuidado |
|---|---|---|
| [[metodo-de-newton\|Newton]] | $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$ | Muy rápido, pero falla si $f'(x_n) = 0$ o si se empieza lejos |
| [[metodo-de-biseccion\|Bisección]] | Quedarse con la mitad donde cambia el signo | Siempre funciona; longitud $\dfrac{b - a}{2^n}$ |
