---
title: 'Tema 15. Sucesiones y sus límites'
description: Resumen del tema 15 de Cálculo para repasar.
sidebar:
  label: '15. Sucesiones y sus límites'
  order: 15
---

## Sucesiones y límites

- [[sucesion|Sucesión]]: se da con el término general o con una recurrencia.
- [[limite-de-una-sucesion|Límite]]: $a_n \to L$ si para cada $\varepsilon > 0$, desde un $N$, $|a_n - L| < \varepsilon$. Convergente implica acotada.
- [[sucesion-monotona-y-acotada|Monótona y acotada]] implica convergente.
- [[induccion|Inducción]]: el caso base y el paso de $n$ a $n + 1$.

## Calcular límites

| Técnica | Cuándo |
|---|---|
| [[limites-de-sucesiones\|Como una función]] | $a_n = f(n)$; $\ln n \ll n^p \ll b^n \ll n! \ll n^n$ |
| [[cociente-de-terminos\|Cociente de términos]] | Factoriales, potencias y raíces $n$-ésimas |
| [[criterio-de-stolz\|Stolz]] | $\dfrac{a_n}{b_n}$ con $a_n$ una suma y $b_n \to +\infty$ creciente |
| [[limite-de-una-recurrencia\|Recurrencia]] | Acotada y monótona; después, $L = f(L)$ |
