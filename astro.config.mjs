// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'calculo',
	exerciseTypes: {
		matematica: '@computer-science-practice/toolkit/components/exercises/MathAnswer.astro',
	},
	figures: '@computer-science-practice/toolkit/figures',
	calculator: true,
	parts: [
		{ label: { es: 'Funciones y límites', en: 'Functions and limits' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Derivadas', en: 'Derivatives' }, topics: [6, 7, 8, 9] },
		{ label: { es: 'Integrales', en: 'Integrals' }, topics: [10, 11, 12, 13, 14] },
		{ label: { es: 'Sucesiones y series', en: 'Sequences and series' }, topics: [15, 16, 17] },
	],
	name: { es: 'Cálculo', en: 'Calculus' },
	starlight: { customCss: ['./src/styles/calculo.css', '@computer-science-practice/toolkit/styles/figures.css'] },
	description: {
		es: 'Cálculo en una variable: límites, continuidad, derivadas, polinomios de Taylor, integrales, sucesiones y series, con ejercicios que se corrigen al momento.',
		en: 'Single-variable calculus: limits, continuity, derivatives, Taylor polynomials, integrals, sequences and series, with exercises that are checked instantly.',
	},
});
