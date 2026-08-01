/**
 * Sarah - Una carta de amor
 * Modulo principal - inicializa todos los componentes
 */

import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/animations.css';
import './styles/responsive.css';
import './styles/dark-mode.css';

import { createPetals, initClosingParticles, initCats } from './js/petals.js';
import { initScrollEvents } from './js/scroll.js';
import { initScrollAnimations, initParallax, initSmoothScroll } from './js/animations.js';
import { initCursorGlow, initLetterReveal, initPhotoShine, initHeartCursor } from './js/effects.js';
import { initCounter } from './js/counter.js';
import { initTheme, initStars, initCandles } from './js/theme.js';

function init() {
    createPetals();
    initClosingParticles();
    initCats();
    initScrollAnimations();
    initSmoothScroll();
    initParallax();
    initCursorGlow();
    initLetterReveal();
    initPhotoShine();
    initHeartCursor();
    initScrollEvents();
    initCounter();
    initTheme();
    initStars();
    initCandles();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
