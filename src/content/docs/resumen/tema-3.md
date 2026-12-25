---
title: 'Tema 3. El límite de una función'
description: Resumen del tema 3 de Cálculo para repasar.
sidebar:
  label: '3. El límite de una función'
  order: 3
---

## Qué es

- [[limite|Límite]]: a qué se acerca $f(x)$ cuando $x$ se acerca a $a$, sin mirar $f(a)$. Si existe, es único.
- [[definicion-formal-de-limite|Definición]]: para todo $\varepsilon > 0$ hay un $\delta > 0$ tal que $0 < |x - a| < \delta$ implica $|f(x) - L| < \varepsilon$. Con
  $mx + n$ sirve $\delta = \frac{\varepsilon}{|m|}$.
- [[limites-laterales|Laterales]]: el límite existe si y solo si los dos existen y coinciden. Mirarlos donde cambia la fórmula.

## Cómo se calcula

1. **Sustituir.** Si sale un número, ese es el límite ([[propiedades-de-los-limites|propiedades]]).
2. Si sale [[indeterminacion-cero-cero|$0$ entre $0$]]: factorizar y simplificar, o multiplicar por el conjugado si hay raíces.
3. Con senos: $\dfrac{\operatorname{sen} u}{u} \to 1$ si $u \to 0$ ([[limite-del-seno|límite del seno]]).
4. Algo que va a $0$ por algo acotado va a $0$ ([[teorema-del-sandwich|sándwich]]).

| Límite en $0$ | Vale |
|---|---|
| $\dfrac{\operatorname{sen} x}{x}$ | $1$ |
| $\dfrac{\operatorname{tg} x}{x}$ | $1$ |
| $\dfrac{1 - \cos x}{x^2}$ | $\dfrac{1}{2}$ |
| $\dfrac{\operatorname{sen}(ax)}{bx}$ | $\dfrac{a}{b}$ |
