---
title: 'Tema 10. Primitivas'
description: Resumen del tema 10 de Cálculo para repasar.
sidebar:
  label: '10. Primitivas'
  order: 10
---

## Primitivas

$\displaystyle\int f(x)\,dx = F(x) + C$ si $F'(x) = f(x)$ ([[primitiva|primitiva]]). La [[tabla-de-primitivas|tabla]] es la de derivadas al revés:

| $f$ | $\int f$ | $f$ | $\int f$ |
|---|---|---|---|
| $x^n$ | $\dfrac{x^{n+1}}{n + 1}$ | $\dfrac{1}{x}$ | $\ln \lvert x \rvert$ |
| $e^x$ | $e^x$ | $\cos x$ | $\operatorname{sen} x$ |
| $\operatorname{sen} x$ | $-\cos x$ | $\dfrac{1}{\cos^2 x}$ | $\operatorname{tg} x$ |
| $\dfrac{1}{1 + x^2}$ | $\operatorname{arctg} x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $\operatorname{arcsen} x$ |

## Métodos

| Método | Cuándo | Cómo |
|---|---|---|
| [[primitivas-casi-inmediatas\|Casi inmediata]] | La derivada de lo de dentro está al lado | $\int f(u)\,u'\,dx = F(u) + C$ |
| [[integracion-por-partes\|Por partes]] | Producto de dos tipos; $\ln x$ o un arco solos | $\int u\,dv = uv - \int v\,du$ |
| [[cambio-de-variable\|Cambio]] | Estorba una raíz o $e^x$ | Cambiar también $dx$ y deshacer el cambio |
| [[integrales-trigonometricas\|Senos y cosenos]] | $\operatorname{sen}^m x \cos^n x$ | Impar: separar un factor. Pares: ángulo doble |

Al terminar, derivar el resultado.
