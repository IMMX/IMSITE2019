/**
 * Insight Media - Home Page (Modern Version)
 * Migrado de MooTools a GSAP
 * 
 * @version 2.0.0
 * @author Insight Media
 */

// ============================================================================
// CONFIGURACIÓN GLOBAL
// ============================================================================

const CONFIG = {
    blockHeight: 650,           // Altura de cada bloque/proyecto
    timeOfActivate: 0.5,        // Duración de animación de entrada (segundos)
    timeOfVerticalScroll: 0.4,  // Duración del scroll vertical (segundos)
    secureDelay: 30,            // Delay de seguridad (ms)
    autoSlideInterval: 3000,    // Intervalo de autoplay (ms)
    easing: {
        main: "expo.inOut",     // Transición principal
        scroll: "expo.inOut",   // Transición de scroll
        back: "back.inOut"      // Transición con rebote
    }
};

// ============================================================================
// ESTADO DE LA APLICACIÓN
// ============================================================================

const state = {
    totalProjects: 0,
    currentProject: 0,
    oldProject: 0,
    totalBlocks: 0,
    currentBlock: 0,
    isAnimating: 0,
    isScrolling: false,
    windowWidth: null,
    windowHeight: null,
    isFooterActive: false,
    timerAutoSlide: null,
    toLoad: [],
    actualAnchor: '',
    loaderSpinner: null
};

// ============================================================================
// REGISTRO DE PLUGINS GSAP
// ============================================================================

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

// ============================================================================
// UTILIDADES
// ============================================================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Almacenar datos en elemento (equivalente a MooTools store)
 */
function storeData(element, key, value) {
    if (!element._data) element._data = {};
    element._data[key] = value;
}

/**
 * Recuperar datos de elemento (equivalente a MooTools retrieve)
 */
function retrieveData(element, key) {
    return element._data ? element._data[key] : undefined;
}

/**
 * Detectar plataforma iOS
 */
function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

/**
 * Obtener tamaño de ventana
 */
function getWindowSize() {
    return {
        x: window.innerWidth,
        y: window.innerHeight
    };
}

/**
 * Obtener posición de scroll
 */
function getScroll() {
    return {
        x: window.scrollX || window.pageXOffset,
        y: window.scrollY || window.pageYOffset
    };
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

document.addEventListener('DOMContentLoaded', onDOMReady);
window.addEventListener('load', onLoad);
window.addEventListener('resize', onResize);
window.addEventListener('keydown', onKeyDown);

/**
 * Cuando el DOM está listo
 */
function onDOMReady() {
    console.log('[InsightMedia] DOM Ready - Iniciando carga...');

    // Redirigir a móvil si es iOS
    if (isIOS()) {
        window.location.href = '/mobile.html';
        return;
    }

    // Configurar layer inicial
    const layer = $('#layer');
    if (layer) {
        layer.style.height = `${$('#page-content').offsetHeight + getWindowSize().y}px`;
    }

    // Configurar body
    document.body.style.overflowY = 'scroll';
    document.body.style.overflowX = 'hidden';

    // Configurar page-content
    const pageContent = $('#page-content');
    if (pageContent) {
        pageContent.style.height = `${getWindowSize().y}px`;
    }

    // Crear animación de carga inicial
    showLoadingAnimation();

    // Pre-cargar imágenes de portada
    preloadCoverImages();
}

/**
 * Mostrar animación de carga
 */
function showLoadingAnimation() {
    const windowSize = getWindowSize();

    // Crear texto "Interactive Agency"
    const firstLoad = document.createElement('div');
    firstLoad.className = 'loading-claim';
    firstLoad.innerHTML = 'Interactive Agency<span></span>';
    Object.assign(firstLoad.style, {
        zIndex: 200,
        position: 'fixed',
        opacity: 0,
        top: '110px',
        left: `${windowSize.x / 2 - 150}px`
    });
    document.body.appendChild(firstLoad);

    // Animar entrada
    gsap.to(firstLoad, {
        opacity: 1,
        left: windowSize.x / 2 - 180,
        duration: 0.4
    });

    // Después de 1 segundo, mostrar segundo texto
    gsap.delayedCall(1, () => {
        gsap.to(firstLoad, { left: windowSize.x / 2 - 170, duration: 0.4 });

        gsap.delayedCall(0.1, () => {
            gsap.to(firstLoad.querySelector('span'), { opacity: 1, duration: 0.4 });

            // Crear segundo texto
            const secondLoad = document.createElement('div');
            secondLoad.className = 'loading-claim';
            secondLoad.textContent = 'that creates great online brand experiences.';
            Object.assign(secondLoad.style, {
                zIndex: 200,
                position: 'fixed',
                opacity: 0,
                top: '110px',
                left: `${windowSize.x / 2 - 125}px`
            });
            document.body.appendChild(secondLoad);

            gsap.to(secondLoad, {
                opacity: 1,
                left: windowSize.x / 2 - 55,
                duration: 0.4
            });
        });
    });
}

/**
 * Pre-cargar imágenes de portada
 */
function preloadCoverImages() {
    const loadedElements = $$('.loaded');
    let loadingLength = 0;
    let loadedCount = 0;

    loadedElements.forEach(item => {
        if (item.id === 'footer') return;

        loadingLength++;
        const bgImage = getComputedStyle(item).backgroundImage;
        const imageUrl = bgImage.replace(/url\(['"]?([^'"]+)['"]?\)/, '$1');

        if (imageUrl && imageUrl !== 'none') {
            const img = new Image();
            img.onload = () => {
                loadedCount++;
                const loadbar = $('#loadbar');
                if (loadbar) {
                    gsap.to(loadbar, {
                        width: Math.round(85 * (loadedCount / loadingLength)),
                        duration: 0.05
                    });
                }
            };
            img.src = imageUrl;
        }
    });
}

/**
 * Cuando la página está completamente cargada
 */
function onLoad() {
    console.log('[InsightMedia] Page Loaded - Iniciando animaciones...');

    initSizes();
    initScrollManager();
    initSwipeManager();
    initAnimations();

    // Destruir loading indicator
    const loading = $('#loading');
    if (loading) loading.remove();

    gsap.delayedCall(0.06, () => {
        const loadbar = $('#loadbar');
        if (loadbar) loadbar.remove();
    });

    // Animar logo
    gsap.delayedCall(0.4, () => {
        const logoDiv = $('#logo > div');
        if (logoDiv) {
            gsap.to(logoDiv, {
                rotation: 0,
                duration: 0.4,
                ease: CONFIG.easing.main
            });
        }
    });

    // Secuencia de entrada principal
    gsap.delayedCall(1.2, () => {
        // Fade out loading claims
        gsap.to('.loading-claim', { opacity: 0, duration: 0.4 });

        // Mover logo
        const logo = $('#logo');
        gsap.to(logo, {
            marginLeft: -450,
            duration: 0.4,
            ease: CONFIG.easing.main,
            onComplete: () => {
                // Mostrar menú
                showMenuAnimation();

                gsap.delayedCall(1.2, () => {
                    revealContent();
                });
            }
        });
    });

    // Configurar estado inicial: TODOS los proyectos con elementos ocultos
    // Solo el proyecto activo mostrará elementos visibles
    $$('.project-container').forEach((container, index) => {
        // Ocultar highlights (imagen a color) - mostrar B/N de fondo
        container.querySelectorAll('.block > .highlight').forEach(highlight => {
            gsap.set(highlight, { opacity: 0 });
        });

        // Ocultar textos
        container.querySelectorAll('.block > .highlight > div > span').forEach(span => {
            gsap.set(span, { opacity: 0, marginTop: -10 });
        });

        // Bollonzo en posición inicial (visible, no deslizado)
        container.querySelectorAll('.block > .bollonzo').forEach(b => {
            gsap.set(b, { right: 0 });
        });
    });

    // Activar SOLO el primer proyecto (hacer visible sus elementos)
    const firstContainer = $$('.project-container')[0];
    if (firstContainer) {
        // Hacer highlights visibles para el primer proyecto
        firstContainer.querySelectorAll('.block > .highlight').forEach(highlight => {
            gsap.set(highlight, { opacity: 1 });
        });

        // Hacer textos visibles para el primer proyecto
        firstContainer.querySelectorAll('.block > .highlight > div > span').forEach(span => {
            gsap.set(span, { opacity: 1, marginTop: 0 });
        });

        // Bollonzo deslizado para el primer proyecto
        firstContainer.querySelectorAll('.block > .bollonzo').forEach(b => {
            gsap.set(b, { right: -1200 });
        });

        // Scroll inicial para la animación de entrada
        firstContainer.scrollLeft = getWindowSize().x * 2;
    }
}

/**
 * Mostrar animación del menú
 */
function showMenuAnimation() {
    const menu = $('#menu');
    const menuItems = $$('#menu a');

    gsap.to(menu, { width: 334, duration: 0.15, ease: CONFIG.easing.main });

    menuItems.forEach((item, index) => {
        gsap.delayedCall(0.13 + index * 0.04, () => {
            gsap.to(item, { opacity: 1, duration: 0.15 });
        });
    });

    // Ocultar menú después de 1 segundo
    menuItems.forEach((item, index) => {
        gsap.delayedCall(1 + (menuItems.length - index) * 0.04, () => {
            gsap.to(item, { opacity: 0, duration: 0.15 });
        });
    });

    gsap.delayedCall(1, () => {
        gsap.to(menu, { width: 0, duration: 0.15, ease: CONFIG.easing.main });
        const pageContent = $('#page-content');
        if (pageContent) pageContent.style.height = 'auto';
    });
}

/**
 * Revelar contenido principal
 */
function revealContent() {
    window.scrollTo(0, 0);

    const layer = $('#layer');
    gsap.to(layer, {
        top: getWindowSize().y,
        duration: 0.8,
        ease: CONFIG.easing.main,
        onComplete: () => {
            // Scroll inicial al primer proyecto
            const firstContainer = $$('.project-container')[0];

            gsap.to(firstContainer, {
                scrollTo: { x: 0 },
                duration: 0.8,
                ease: CONFIG.easing.main,
                onStart: () => state.isAnimating++,
                onComplete: () => {
                    state.isAnimating--;

                    // Mostrar mapa de navegación
                    const mapLinks = $$('#map > a');
                    mapLinks.forEach(link => {
                        gsap.delayedCall(Math.random() * 1.3, () => {
                            link.style.display = 'block';
                        });
                    });

                    // Cargar primera imagen lazy
                    if (state.toLoad.length > 0) {
                        const firstBlock = state.toLoad.shift();
                        firstBlock.img.src = firstBlock.url;
                    }

                    // Iniciar verificación de hash
                    setInterval(checkHash, 100);
                }
            });

            // Eliminar layer y loading claims
            layer.remove();
            $$('.loading-claim').forEach(el => el.remove());
        }
    });
}

// ============================================================================
// CONFIGURACIÓN DE TAMAÑOS
// ============================================================================

function initSizes() {
    const windowSize = getWindowSize();

    document.body.style.width = `${windowSize.x}px`;
    document.body.style.height = `${windowSize.y}px`;

    const pageContent = $('#page-content');
    if (pageContent) {
        pageContent.style.width = `${windowSize.x}px`;
    }

    $$('.project-container').forEach(container => {
        container.style.width = `${windowSize.x}px`;
    });

    const footerContainer = $('#footer-container');
    if (footerContainer) {
        footerContainer.style.height = `${Math.max(windowSize.y, 1000)}px`;
    }

    // Ajustar scroll si hay redimensionamiento
    if (state.windowWidth && windowSize.x > 900) {
        const currentContainer = $$('.project-container')[state.currentProject];
        if (currentContainer) {
            currentContainer.scrollLeft = (windowSize.x / state.windowWidth) * currentContainer.scrollLeft;
        }
    } else if (state.windowWidth) {
        const currentContainer = $$('.project-container')[state.currentProject];
        if (currentContainer) {
            currentContainer.scrollLeft = 0;
        }
    }

    state.windowWidth = windowSize.x;

    // Configurar tamaños de proyectos y bloques
    $$('.project').forEach(project => {
        const blocks = project.querySelectorAll('.block');
        project.style.width = `${windowSize.x * blocks.length}px`;

        blocks.forEach((block, index) => {
            block.style.width = `${windowSize.x + 1}px`;
            block.style.left = `${index * windowSize.x}px`;
        });
    });

    state.totalProjects = $$('.project').length - 1;
    state.totalBlocks = $$('.block').length;
}

function onResize() {
    initSizes();
}

// ============================================================================
// INICIALIZACIÓN DE ANIMACIONES
// ============================================================================

function initAnimations() {
    let mapWidth = 0;

    // Configurar bloques
    $$('.block').forEach((block, index) => {
        storeData(block, 'indexBlock', index);

        const url = block.getAttribute('url');
        if (url) {
            const imgData = {
                indexBlock: index,
                url: url,
                img: new Image()
            };

            imgData.img.onload = function () {
                const targetBlock = $$('.block')[imgData.indexBlock];
                gsap.set(targetBlock, { opacity: 0 });
                targetBlock.classList.add('loaded');
                gsap.to(targetBlock, { opacity: 1, duration: 0.3 });

                if (state.currentBlock === imgData.indexBlock && state.loaderSpinner) {
                    state.loaderSpinner = null;
                }

                const mapLink = $$('#map > a')[imgData.indexBlock];
                if (mapLink) mapLink.classList.remove('loading');

                // Cargar siguiente imagen
                if (state.toLoad.length > 0) {
                    gsap.delayedCall(0.1, () => {
                        const next = state.toLoad.shift();
                        next.img.src = next.url;
                    });
                }
            };

            state.toLoad.push(imgData);
        }
    });

    // Configurar proyectos y mapa de navegación
    $$('.project').forEach((project, indexProject) => {
        storeData(project, 'indexProject', indexProject);

        project.querySelectorAll('.block').forEach((block, indexBlock) => {
            storeData(block, 'indexProject', indexProject);

            const globalBlockIndex = retrieveData(block, 'indexBlock');

            // Crear punto en el mapa
            const mapLink = document.createElement('a');
            mapLink.href = '';
            mapLink.setAttribute('rel', globalBlockIndex);
            Object.assign(mapLink.style, {
                top: `${indexProject * 10}px`,
                left: `${indexBlock * 10}px`,
                display: 'none'
            });

            mapLink.addEventListener('click', (event) => {
                event.preventDefault();
                if (state.isAnimating || mapLink.classList.contains('loading')) return;

                const blockIndexProject = retrieveData(block, 'indexProject');
                if (blockIndexProject !== state.currentProject) {
                    deActivateProject($$('.project')[state.currentProject], () => {
                        goToBlock(globalBlockIndex);
                    });
                } else {
                    scrollToBlock($$('.block')[globalBlockIndex]);
                }
            });

            $('#map').appendChild(mapLink);

            if (indexBlock * 10 + 8 > mapWidth) {
                mapWidth = indexBlock * 10 + 8;
            }
        });
    });

    // Marcar imágenes no cargadas
    state.toLoad.forEach(item => {
        const link = $(`a[rel="${item.indexBlock}"]`);
        if (link) link.classList.add('loading');
    });

    // Activar primer punto del mapa
    const firstMapLink = $$('#map > a')[0];
    if (firstMapLink) firstMapLink.classList.add('active');

    const map = $('#map');
    if (map) map.style.width = `${mapWidth}px`;

    // Configurar eventos del menú
    initMenuEvents();

    // Configurar eventos del logo (autoplay)
    initLogoEvents();
}

/**
 * Configurar eventos del menú
 */
function initMenuEvents() {
    const menu = $('#menu');
    const logo = $('#logo');
    let menuTimer;

    const showMenu = () => {
        if (state.isFooterActive) return;
        clearTimeout(menuTimer);

        gsap.to(menu, { width: 334, duration: 0.15, ease: CONFIG.easing.main });
        $$('#menu > *').forEach((item, index) => {
            gsap.delayedCall(0.13 + index * 0.07, () => {
                gsap.to(item, { opacity: 1, duration: 0.15 });
            });
        });
    };

    const hideMenu = () => {
        clearTimeout(menuTimer);
        menuTimer = setTimeout(() => {
            $$('#menu > *').forEach((item, index) => {
                gsap.delayedCall(($$('#menu > *').length - index) * 0.04, () => {
                    gsap.to(item, { opacity: 0, duration: 0.15 });
                });
            });
            gsap.delayedCall(0.2, () => {
                gsap.to(menu, { width: 0, duration: 0.15, ease: CONFIG.easing.main });
            });
        }, 200);
    };

    [logo, menu].forEach(el => {
        el.addEventListener('mouseenter', showMenu);
        el.addEventListener('mouseleave', hideMenu);
    });

    // "Quienes somos" link
    const whoLink = $('.who');
    if (whoLink) {
        whoLink.addEventListener('click', (event) => {
            event.preventDefault();
            if (state.isAnimating) return;

            if (state.totalProjects - 1 !== state.currentProject) {
                deActivateProject($$('.project')[state.currentProject], () => {
                    goToProject(state.totalProjects - 1, 1.5);
                });
                gsap.to(menu, { width: 0, duration: 0.15, ease: CONFIG.easing.main });
            }
        });
    }

    // "Contacto" link
    const contactLink = $('.contact');
    if (contactLink) {
        contactLink.addEventListener('click', (event) => {
            event.preventDefault();
            deActivateProject($$('.project')[state.currentProject], () => {
                goToProject(state.totalProjects, 1.5);
            });
            gsap.to(menu, { width: 0, duration: 0.15, ease: CONFIG.easing.main });
        });
    }

    // "Demo Reel" link
    const reelsLink = $('.reels');
    if (reelsLink) {
        reelsLink.addEventListener('click', (event) => {
            event.preventDefault();
            window.location = "https://insightmedia.com.mx/reels";
        });
    }

    // Configurar estilos iniciales del menú
    gsap.set(menu, { width: 0 });
    $$('#menu > *').forEach(item => gsap.set(item, { opacity: 0 }));
}

/**
 * Configurar eventos del logo (autoplay)
 */
function initLogoEvents() {
    const logo = $('#logo');
    const logoInnerDiv = $('#logo > div > div');

    if (!logo) return;

    logo.addEventListener('click', () => {
        if (isIOS()) return;

        if (state.timerAutoSlide) {
            clearInterval(state.timerAutoSlide);
            state.timerAutoSlide = null;
        } else {
            autoSlide();
            state.timerAutoSlide = setInterval(autoSlide, CONFIG.autoSlideInterval);
        }
        updatePlayPauseButton();
    });

    logo.addEventListener('mouseenter', updatePlayPauseButton);
    logo.addEventListener('mouseleave', () => {
        if (logoInnerDiv) {
            gsap.set(logoInnerDiv, { opacity: 0 });
        }
    });

    // Pre-cargar imagen de pause
    new Image().src = '../images/pause.png';
}

/**
 * Actualizar botón de play/pause
 */
function updatePlayPauseButton() {
    const logoInnerDiv = $('#logo > div > div');
    if (!logoInnerDiv) return;

    const icon = state.timerAutoSlide ? 'pause' : 'play';
    logoInnerDiv.style.backgroundImage = `url(../images/${icon}.png)`;
    gsap.set(logoInnerDiv, { opacity: 1 });
}

/**
 * Activar proyecto (secuencia de entrada - muestra highlight y textos)
 */
function activateProject(projectContainer, callback) {
    const project = projectContainer.querySelector('.project');
    const firstBlock = project.querySelector('.block');
    const highlight = firstBlock.querySelector('.highlight');
    const bollonzo = firstBlock.querySelector('.bollonzo');
    const textSpans = firstBlock.querySelectorAll('.highlight .title-sx span, .highlight .title-dx span');

    state.currentBlock = retrieveData(firstBlock, 'indexBlock');

    // Ejecutar animación especial si existe
    const animationIn = firstBlock.getAttribute('animation-in');
    if (animationIn && window[animationIn]) {
        window[animationIn]();
    } else {
        enterBlockDefault();
    }

    // Actualizar hash URL
    state.actualAnchor = projectContainer.getAttribute('name');
    if (state.actualAnchor) {
        location.hash = '#' + state.actualAnchor;
    }

    // Actualizar mapa de navegación
    $$('#map > a.active').forEach(el => el.classList.remove('active'));
    const activeMapLink = $(`a[rel="${state.currentBlock}"]`);
    if (activeMapLink) activeMapLink.classList.add('active');

    const map = $('#map');
    const projectIndex = retrieveData(project, 'indexProject');
    if (map) {
        map.style.top = `${projectIndex * CONFIG.blockHeight + 20}px`;
        gsap.to(map, { opacity: 1, duration: 0.3 });
    }

    // Caso especial: Footer
    if (projectIndex === state.totalProjects) {
        gsap.set($('#menu'), { width: 0 });
        $$('#menu > a').forEach(el => gsap.set(el, { opacity: 0 }));

        gsap.to('.data > span', {
            paddingLeft: 100,
            color: '#8a8a8a',
            duration: 0.5,
            ease: CONFIG.easing.main
        });

        gsap.delayedCall(0.3, () => {
            $('#header').style.zIndex = 200;
        });

        gsap.to('#mailto, #mailbutton > h4', { color: '#8b8b8b', duration: 0.1 });
        gsap.to('#wetweetwhat, #tweet p', { color: '#5a5a5a', duration: 0.1 });

        state.isFooterActive = true;
        return;
    }

    // Animación de entrada: mostrar highlight (imagen a color)
    gsap.to(highlight, {
        opacity: 1,
        duration: CONFIG.timeOfActivate,
        ease: CONFIG.easing.main
    });

    // Animación de textos (escalonados, caen desde arriba)
    textSpans.forEach((span, index) => {
        gsap.delayedCall(CONFIG.timeOfActivate + 0.3 + index * 0.1, () => {
            gsap.to(span, {
                opacity: 1,
                marginTop: 0,
                duration: CONFIG.timeOfActivate,
                ease: CONFIG.easing.main
            });
        });
    });

    // Deslizar bollonzo hacia la derecha
    gsap.delayedCall(CONFIG.timeOfActivate, () => {
        gsap.to(bollonzo, {
            right: -1200,
            duration: CONFIG.timeOfActivate,
            ease: CONFIG.easing.main
        });
    });

    if (isIOS()) {
        const header = $('#header');
        if (header) {
            header.style.top = `${getScroll().y}px`;
            gsap.to(header, { opacity: 1, duration: 0.3 });
        }
    }

    if (callback) {
        gsap.delayedCall(CONFIG.timeOfActivate * 2, callback);
    }
}

/**
 * Desactivar proyecto (secuencia de salida - oculta highlight y textos)
 */
function deActivateProject(project, callback, outTime) {
    const map = $('#map');
    gsap.to(map, { opacity: 0, duration: 0.3 });

    const projectIndex = retrieveData(project, 'indexProject');

    // Caso especial: Footer
    if (projectIndex === state.totalProjects) {
        gsap.delayedCall(CONFIG.timeOfActivate, () => {
            gsap.to('.data > span', {
                paddingLeft: 70,
                color: '#383838',
                duration: 0.5,
                ease: CONFIG.easing.main
            });
            $('#header').style.zIndex = 10;
        });

        gsap.to('#mailto, #mailbutton > h4, #wetweetwhat, #tweet p', {
            color: '#383838',
            duration: 0.1
        });

        state.isFooterActive = false;

        gsap.delayedCall(CONFIG.timeOfActivate * 2, () => {
            project.querySelectorAll('.block > .bollonzo').forEach(b => {
                gsap.set(b, { right: 0 });
            });
        });

        if (callback) {
            gsap.delayedCall(outTime || CONFIG.timeOfActivate, callback);
        }
        return;
    }

    // Animación de salida: ocultar textos (suben y desaparecen)
    const textSpans = project.querySelectorAll('.block > .highlight > div > span');
    textSpans.forEach((span, index) => {
        gsap.delayedCall(index * 0.1, () => {
            gsap.to(span, {
                opacity: 0,
                marginTop: -10,
                duration: CONFIG.timeOfActivate,
                ease: CONFIG.easing.main
            });
        });
    });

    // Ocultar highlight (imagen a color) - vuelve a mostrar B/N
    gsap.to(project.querySelectorAll('.block > .highlight'), {
        opacity: 0,
        duration: CONFIG.timeOfActivate
    });

    // Resetear bollonzo a posición inicial
    gsap.delayedCall(CONFIG.timeOfActivate * 2, () => {
        project.querySelectorAll('.block > .bollonzo').forEach(b => {
            gsap.set(b, { right: 0 });
        });
    });

    if (callback) {
        gsap.delayedCall(outTime || CONFIG.timeOfActivate * 2, callback);
    }
}

/**
 * Animación de entrada por defecto
 */
function enterBlockDefault() {
    const currentBlock = $$('.block')[state.currentBlock];
    const map = $('#map');

    if (currentBlock.classList.contains('dark')) {
        map.classList.add('dark');
    } else {
        map.classList.remove('dark');
    }

    if (!currentBlock.classList.contains('loaded')) {
        // Mostrar spinner
        console.log('[InsightMedia] Cargando imagen del bloque', state.currentBlock);
    }
}

/**
 * Animación de entrada para staff
 */
window.enterStaff = function () {
    enterBlockDefault();
};

// ============================================================================
// NAVEGACIÓN
// ============================================================================

/**
 * Ir a un proyecto específico
 */
function goToProject(projectIndex, duration = 0.7) {
    state.isScrolling = true;
    const targetContainer = $$('.project-container')[projectIndex];

    gsap.to(window, {
        scrollTo: { y: targetContainer, autoKill: false },
        duration: duration,
        ease: CONFIG.easing.scroll,
        onStart: () => state.isAnimating++,
        onComplete: () => {
            $$('.project-container').forEach(c => c.scrollLeft = 0);
            activateProject(targetContainer);

            gsap.delayedCall(CONFIG.secureDelay / 1000, () => {
                state.isAnimating--;
                state.isScrolling = false;
            });
        }
    });

    state.currentProject = projectIndex;
}

/**
 * Ir a un bloque específico
 */
function goToBlock(blockIndex, duration = 0.7) {
    state.isScrolling = true;
    const targetBlock = $$('.block')[blockIndex];
    const targetContainer = targetBlock.closest('.project-container');

    gsap.to(window, {
        scrollTo: { y: targetContainer, autoKill: false },
        duration: duration,
        ease: CONFIG.easing.scroll,
        onStart: () => state.isAnimating++,
        onComplete: () => {
            $$('.project-container').forEach(c => c.scrollLeft = 0);
            activateProject(targetContainer, () => scrollToBlock(targetBlock));

            gsap.delayedCall(CONFIG.secureDelay / 1000, () => {
                state.isAnimating--;
                state.isScrolling = false;
            });
        }
    });

    state.currentProject = retrieveData(targetBlock, 'indexProject');
}

/**
 * Scroll a un bloque dentro del proyecto actual
 */
function scrollToBlock(block) {
    const container = $$('.project-container')[state.currentProject];

    gsap.to(container, {
        scrollTo: { x: block, autoKill: false },
        duration: 0.7,
        ease: CONFIG.easing.scroll,
        onComplete: () => {
            state.currentBlock = retrieveData(block, 'indexBlock');

            const animationIn = block.getAttribute('animation-in');
            if (animationIn && window[animationIn]) {
                window[animationIn]();
            } else {
                enterBlockDefault();
            }

            // Actualizar mapa de navegación
            $$('#map > a.active').forEach(el => el.classList.remove('active'));
            const activeLink = $(`a[rel="${state.currentBlock}"]`);
            if (activeLink) activeLink.classList.add('active');

            // Animación de indicador de siguiente slide (durante autoplay)
            if (state.timerAutoSlide) {
                [0.9, 1.5, 2.1].forEach(delay => {
                    gsap.delayedCall(delay, () => {
                        if (state.timerAutoSlide) {
                            $(`a[rel="${state.currentBlock + 1}"]`)?.classList.add('active');
                        }
                    });
                });
                [1.2, 1.8].forEach(delay => {
                    gsap.delayedCall(delay, () => {
                        $(`a[rel="${state.currentBlock + 1}"]`)?.classList.remove('active');
                    });
                });
            }
        }
    });
}

/**
 * Autoplay
 */
function autoSlide() {
    if (state.isAnimating) {
        if (state.timerAutoSlide) {
            clearInterval(state.timerAutoSlide);
            state.timerAutoSlide = null;
        }
        return;
    }

    const nextBlockIndex = (state.currentBlock + 1) % state.totalBlocks;
    const nextBlock = $$('.block')[nextBlockIndex];

    if (retrieveData(nextBlock, 'indexProject') !== state.currentProject) {
        deActivateProject($$('.project')[state.currentProject], () => {
            goToBlock(nextBlockIndex);
        });
    } else {
        scrollToBlock(nextBlock);
    }
}

// ============================================================================
// GESTIÓN DE SCROLL
// ============================================================================

let scrollTimer;

function initScrollManager() {
    window.addEventListener('scroll', onScroll);
}

function onScroll() {
    if (state.isScrolling) return;
    if (getScroll().y > CONFIG.blockHeight * state.totalProjects + 70 && state.isFooterActive) return;

    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
        state.isScrolling = true;
        scrollAnchor();
    }, 250);
}

function scrollAnchor() {
    const currentScrollProject = Math.min(
        Math.round(getScroll().y / CONFIG.blockHeight),
        state.totalProjects
    );

    if (state.currentProject !== currentScrollProject) {
        const oldProjectIndex = state.currentProject;

        gsap.to(window, {
            scrollTo: { y: currentScrollProject * CONFIG.blockHeight, autoKill: false },
            duration: CONFIG.timeOfVerticalScroll,
            ease: CONFIG.easing.back,
            onStart: () => state.isAnimating += 10,
            onComplete: () => {
                state.oldProject = state.currentProject;
                state.currentProject = currentScrollProject;

                if (state.oldProject < state.currentProject || state.oldProject > state.currentProject + 1) {
                    // Cambio de proyecto grande - resetear proyecto anterior
                    state.isFooterActive = false;

                    // Resetear elementos del proyecto anterior
                    const oldContainer = $$('.project-container')[state.oldProject];
                    oldContainer.querySelectorAll('.block > .highlight').forEach(h => {
                        gsap.set(h, { opacity: 0 });
                    });
                    oldContainer.querySelectorAll('.block > .bollonzo').forEach(b => {
                        gsap.set(b, { right: 0 });
                    });
                    oldContainer.querySelectorAll('.block > .highlight > div > span').forEach(s => {
                        gsap.set(s, { opacity: 0, marginTop: -10 });
                    });

                    $$('.project-container').forEach(c => c.scrollLeft = 0);

                    gsap.set('.data > span', { paddingLeft: 70, color: '#383838' });
                    $('#header').style.zIndex = 10;
                    gsap.set('#mailto, #mailbutton > h4, #wetweetwhat, #tweet p', { color: '#383838' });

                    activateProject($$('.project-container')[state.currentProject]);
                } else {
                    // Cambio de proyecto pequeño
                    const oldContainer = $$('.project-container')[state.oldProject];

                    if (oldContainer.scrollLeft > 0) {
                        gsap.to(oldContainer, {
                            scrollTo: { x: 0 },
                            duration: 1.5,
                            ease: CONFIG.easing.scroll,
                            onStart: () => state.isAnimating++,
                            onComplete: () => {
                                deActivateProject(oldContainer.querySelector('.project'));
                                gsap.delayedCall(CONFIG.timeOfActivate, () => {
                                    activateProject($$('.project-container')[state.currentProject]);
                                });
                                state.isAnimating--;
                            }
                        });
                    } else {
                        deActivateProject(oldContainer.querySelector('.project'));
                        gsap.delayedCall(CONFIG.timeOfActivate, () => {
                            activateProject($$('.project-container')[state.currentProject]);
                        });
                    }
                }

                gsap.delayedCall(CONFIG.secureDelay / 1000, () => {
                    state.isAnimating -= 10;
                    state.isScrolling = false;
                });
            }
        });
    } else if (state.currentProject !== getScroll().y / CONFIG.blockHeight) {
        gsap.to(window, {
            scrollTo: { y: state.currentProject * CONFIG.blockHeight, autoKill: false },
            duration: CONFIG.timeOfVerticalScroll,
            ease: CONFIG.easing.back,
            onStart: () => state.isAnimating += 10,
            onComplete: () => {
                gsap.delayedCall(CONFIG.secureDelay / 1000, () => {
                    state.isAnimating -= 10;
                    state.isScrolling = false;
                });

                if (isIOS()) {
                    const header = $('#header');
                    if (header) {
                        header.style.top = `${getScroll().y}px`;
                        gsap.to(header, { opacity: 1, duration: 0.3 });
                    }
                }
            }
        });
    } else {
        gsap.delayedCall(CONFIG.secureDelay / 1000, () => {
            state.isScrolling = false;
        });
    }
}

// ============================================================================
// GESTIÓN DE SWIPE/CLICK
// ============================================================================

function initSwipeManager() {
    $$('.block').forEach(block => {
        block.addEventListener('click', onBlockClick);
    });
}

function onBlockClick(event) {
    // Detener autoplay
    if (state.timerAutoSlide) {
        clearInterval(state.timerAutoSlide);
        state.timerAutoSlide = null;
    }

    if (state.isScrolling || state.isFooterActive) return;

    const block = event.currentTarget;
    const project = block.closest('.project');
    const projectIndex = retrieveData(project, 'indexProject');

    // Si el click es en otro proyecto
    if (projectIndex !== state.currentProject) {
        event.preventDefault();

        const currentContainer = $$('.project-container')[state.currentProject];

        if (currentContainer.scrollLeft > 0) {
            gsap.to(currentContainer, {
                scrollTo: { x: 0 },
                duration: 1.5,
                ease: CONFIG.easing.scroll,
                onStart: () => state.isAnimating++,
                onComplete: () => {
                    deActivateProject($$('.project')[state.currentProject], () => {
                        goToProject(projectIndex);
                    });
                    state.isAnimating--;
                }
            });
        } else {
            deActivateProject($$('.project')[state.currentProject], () => {
                goToProject(projectIndex);
            });
        }
        return;
    }

    if (isIOS()) return;

    const windowSize = getWindowSize();

    // Click en mitad derecha o en primer bloque: avanzar
    if (event.pageX >= windowSize.x / 2 || state.currentBlock === 0) {
        const nextBlock = block.nextElementSibling;

        if (nextBlock && nextBlock.classList.contains('block')) {
            scrollToBlock(nextBlock);
        } else {
            // Último bloque del proyecto -> ir al siguiente proyecto
            const container = block.closest('.project-container');
            const nextContainer = container.nextElementSibling;

            if (container.scrollLeft > 0) {
                gsap.to(container, {
                    scrollTo: { x: 0 },
                    duration: 1.5,
                    ease: CONFIG.easing.scroll,
                    onStart: () => state.isAnimating++,
                    onComplete: () => {
                        if (nextContainer && nextContainer.classList.contains('project-container')) {
                            const nextProjectIndex = retrieveData(nextContainer.querySelector('.project'), 'indexProject');
                            deActivateProject(project, () => goToProject(nextProjectIndex));
                        } else {
                            deActivateProject(project, () => goToProject(0, 1.5));
                        }
                        state.isAnimating--;
                    }
                });
            } else {
                if (nextContainer && nextContainer.classList.contains('project-container')) {
                    const nextProjectIndex = retrieveData(nextContainer.querySelector('.project'), 'indexProject');
                    deActivateProject(project, () => goToProject(nextProjectIndex));
                } else {
                    deActivateProject(project, () => goToProject(0, 1.5));
                }
            }
        }
    } else {
        // Click en mitad izquierda: retroceder
        const prevBlock = block.previousElementSibling;

        if (prevBlock && prevBlock.classList.contains('block')) {
            scrollToBlock(prevBlock);
        } else {
            // Primer bloque del proyecto -> ir al proyecto anterior
            const container = block.closest('.project-container');
            const prevContainer = container.previousElementSibling;

            if (prevContainer && prevContainer.classList.contains('project-container')) {
                const prevProjectIndex = retrieveData(prevContainer.querySelector('.project'), 'indexProject');
                deActivateProject(project, () => goToProject(prevProjectIndex));
            }
        }
    }
}

// ============================================================================
// GESTIÓN DE TECLADO
// ============================================================================

function onKeyDown(event) {
    // Detener autoplay
    if (state.timerAutoSlide) {
        clearInterval(state.timerAutoSlide);
        state.timerAutoSlide = null;
    }

    switch (event.key) {
        case 'ArrowRight':
            event.preventDefault();
            if (state.isAnimating) return;

            const nextBlockIndex = (state.currentBlock + 1) % state.totalBlocks;
            const nextBlock = $$('.block')[nextBlockIndex];

            if (retrieveData(nextBlock, 'indexProject') !== state.currentProject) {
                deActivateProject($$('.project')[state.currentProject], () => {
                    goToBlock(nextBlockIndex);
                });
            } else {
                scrollToBlock(nextBlock);
            }
            break;

        case 'ArrowLeft':
            event.preventDefault();
            if (state.currentBlock === 0 || state.isAnimating) return;

            const prevBlockIndex = (state.totalBlocks + state.currentBlock - 1) % state.totalBlocks;
            const prevBlock = $$('.block')[prevBlockIndex];

            if (retrieveData(prevBlock, 'indexProject') !== state.currentProject) {
                deActivateProject($$('.project')[state.currentProject], () => {
                    goToProject(state.currentProject - 1);
                });
            } else {
                scrollToBlock(prevBlock);
            }
            break;

        case 'ArrowUp':
            event.preventDefault();
            if (state.currentProject === 0 || state.isAnimating) return;

            deActivateProject($$('.project')[state.currentProject], () => {
                goToProject(state.currentProject - 1);
            });
            break;

        case 'ArrowDown':
        case ' ':
            event.preventDefault();
            if (state.currentProject === state.totalProjects || state.isAnimating) return;

            deActivateProject($$('.project')[state.currentProject], () => {
                goToProject(state.currentProject + 1);
            });
            break;
    }
}

// ============================================================================
// DEEP LINKING
// ============================================================================

function checkHash() {
    if (location.hash && state.actualAnchor !== location.hash.substring(1)) {
        state.actualAnchor = location.hash.substring(1);
        const anchor = $(`div[name="${state.actualAnchor}"]`);

        if (anchor) {
            gsap.to(window, {
                scrollTo: { y: anchor, autoKill: false },
                duration: 0.8,
                ease: CONFIG.easing.scroll,
                onStart: () => state.isAnimating++,
                onComplete: () => state.isAnimating--
            });
        }
    }
}

// ============================================================================
// FOOTER ESPECÍFICO
// ============================================================================

// Configurar mailbutton
document.addEventListener('DOMContentLoaded', () => {
    const mailbutton = $('#mailbutton');
    if (mailbutton) {
        mailbutton.addEventListener('mouseenter', () => {
            if (state.isFooterActive) {
                gsap.to('#mailbutton > *', { color: '#ffffff', duration: 0.1 });
            }
        });

        mailbutton.addEventListener('mouseleave', () => {
            if (state.isFooterActive) {
                gsap.to('#mailbutton > *', { color: '#8b8b8b', duration: 0.1 });
            } else {
                gsap.to('#mailbutton > *', { color: '#383838', duration: 0.1 });
            }
        });

        mailbutton.addEventListener('click', (event) => {
            event.preventDefault();
            window.location.href = 'mailto:equipo@insightmedia.com.mx?subject=Solicitud de Información';
        });
    }
});

console.log('[InsightMedia] home-modern.js cargado correctamente');
