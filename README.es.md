# Cálculo

Asignatura de Cálculo de **Computer Science Practice**, un proyecto con material de refuerzo para el
Grado en Ingeniería Informática. Cubre el cálculo en una variable, de los números reales a las
series. El contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/calculo/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos resueltos, gráficas y demostraciones. |
| Conceptos | Una ficha por concepto: definiciones, teoremas, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | Unos 140 por tema (70 en los dos primeros), de tres niveles, con pistas y corrección al momento, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Diecisiete temas en cuatro bloques:

**Funciones y límites**

1. [Los números reales](https://computer-science-practice.github.io/calculo/temario/tema-1/)
2. [Funciones](https://computer-science-practice.github.io/calculo/temario/tema-2/)
3. [El límite de una función](https://computer-science-practice.github.io/calculo/temario/tema-3/)
4. [Límites infinitos, indeterminaciones y asíntotas](https://computer-science-practice.github.io/calculo/temario/tema-4/)
5. [Continuidad](https://computer-science-practice.github.io/calculo/temario/tema-5/)

**Derivadas**

6. [La derivada](https://computer-science-practice.github.io/calculo/temario/tema-6/)
7. [Teorema del valor medio y regla de L'Hôpital](https://computer-science-practice.github.io/calculo/temario/tema-7/)
8. [Extremos, optimización y representación de funciones](https://computer-science-practice.github.io/calculo/temario/tema-8/)
9. [Polinomio de Taylor y método de Newton](https://computer-science-practice.github.io/calculo/temario/tema-9/)

**Integrales**

10. [Primitivas](https://computer-science-practice.github.io/calculo/temario/tema-10/)
11. [Primitivas de funciones racionales](https://computer-science-practice.github.io/calculo/temario/tema-11/)
12. [La integral de Riemann y el teorema fundamental del cálculo](https://computer-science-practice.github.io/calculo/temario/tema-12/)
13. [Áreas, volúmenes e integración numérica](https://computer-science-practice.github.io/calculo/temario/tema-13/)
14. [Integrales impropias](https://computer-science-practice.github.io/calculo/temario/tema-14/)

**Sucesiones y series**

15. [Sucesiones y sus límites](https://computer-science-practice.github.io/calculo/temario/tema-15/)
16. [Progresiones y recurrencias lineales](https://computer-science-practice.github.io/calculo/temario/tema-16/)
17. [Series](https://computer-science-practice.github.io/calculo/temario/tema-17/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las fórmulas se escriben en LaTeX entre dólares (`$x^2$`, o `$$ … $$` en un bloque aparte), y las
gráficas se dibujan al compilar a partir de sus funciones. La configuración común, el encabezado, el
pie y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
