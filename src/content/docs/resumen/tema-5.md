---
title: 'Tema 5. Continuidad'
description: Resumen del tema 5 de Cálculo para repasar.
sidebar:
  label: '5. Continuidad'
  order: 5
---

## Continuidad

- [[continuidad|Continua en $a$]]: $\displaystyle\lim_{x \to a} f(x) = f(a)$. Existe el valor, existe el límite y coinciden.
- Las [[operaciones-con-continuas|elementales]] son continuas en su dominio: mirar solo donde cambia la fórmula y donde falta un punto.

| Discontinuidad | Cómo se reconoce |
|---|---|
| [[discontinuidad-evitable\|Evitable]] | El límite es un número, distinto de $f(a)$ o sin $f(a)$ |
| [[discontinuidad-de-salto\|De salto]] | Laterales finitos y distintos |
| [[discontinuidad-esencial\|Esencial]] | Algún lateral es infinito o no existe |

## Teoremas en $[a, b]$ con $f$ continua

- [[teorema-de-bolzano|Bolzano]]: signos distintos en los extremos, al menos una solución de $f(x) = 0$ dentro.
- [[teorema-de-los-valores-intermedios|Valores intermedios]]: toma todos los valores entre $f(a)$ y $f(b)$. Para $f(x) = g(x)$, estudiar la resta.
- [[teorema-de-weierstrass|Weierstrass]]: alcanza máximo y mínimo.

## Bisección

[[metodo-de-biseccion|Partir por la mitad]] y quedarse con el lado en el que cambia el signo. Tras $n$ pasos, el intervalo mide $\dfrac{b - a}{2^n}$.
