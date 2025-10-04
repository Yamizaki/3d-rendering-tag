/**
 * XGO Energizante - Catálogo Premium
 * JavaScript para efectos parallax, animaciones e interactividad
 */

// ============================================================================
// CONFIGURACIÓN
// ============================================================================

const CONFIG = {
    parallax: {
        enabled: true,
        smoothing: 0.1,
        maxSpeed: 2
    },
    animations: {
        observerThreshold: 0.1,
        observerRootMargin: '0px 0px -100px 0px'
    },
    particles: {
        count: 50,
        maxSize: 4,
        minSize: 1,
        speed: 0.5
    },
    zoom: {
        enabled: true,
        minScale: 0.8,      // Escala mínima (80%)
        maxScale: 2.0,      // Escala máxima (200%)
        smoothing: 0.15     // Suavizado del zoom
    }
};

// ============================================================================
// VARIABLES GLOBALES
// ============================================================================

let scrollY = 0;
let targetScrollY = 0;
let isScrolling = false;
let animationFrameId = null;

// Variables para zoom
let currentScale = 1;
let targetScale = 1;

// ============================================================================
// NAVBAR SCROLL
// ============================================================================

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll para links de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================================================
// EFECTO PARALLAX
// ============================================================================

function initParallax() {
    if (!CONFIG.parallax.enabled) return;
    
    const parallaxElements = document.querySelectorAll('.parallax-layer');
    
    function updateParallax() {
        // Suavizar el scroll
        targetScrollY = window.scrollY;
        scrollY += (targetScrollY - scrollY) * CONFIG.parallax.smoothing;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.speed) || 0.5;
            const yPos = -(scrollY * speed);
            
            // Aplicar transformación con GPU acceleration
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
        
        animationFrameId = requestAnimationFrame(updateParallax);
    }
    
    updateParallax();
}

// ============================================================================
// PARTÍCULAS DE FONDO
// ============================================================================

function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particles = [];
    
    // Crear partículas
    for (let i = 0; i < CONFIG.particles.count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * (CONFIG.particles.maxSize - CONFIG.particles.minSize) + CONFIG.particles.minSize;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(0, 255, 136, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            animation: float-particle ${duration}s ease-in-out ${delay}s infinite;
            pointer-events: none;
        `;
        
        particlesContainer.appendChild(particle);
        particles.push(particle);
    }
    
    // Agregar animación CSS si no existe
    if (!document.getElementById('particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes float-particle {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.3;
                }
                25% {
                    transform: translate(20px, -30px) scale(1.2);
                    opacity: 0.6;
                }
                50% {
                    transform: translate(-20px, -60px) scale(0.8);
                    opacity: 0.4;
                }
                75% {
                    transform: translate(30px, -30px) scale(1.1);
                    opacity: 0.5;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================================================
// INTERSECTION OBSERVER - ANIMACIONES AL SCROLL
// ============================================================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: CONFIG.animations.observerThreshold,
        rootMargin: CONFIG.animations.observerRootMargin
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animar elementos hijos con delay
                const children = entry.target.querySelectorAll('.animate-child');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate-in');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observar elementos
    const animateElements = document.querySelectorAll('.beneficio-card, .sabor-card, .timeline-item, .info-card');
    animateElements.forEach(el => observer.observe(el));
}

// ============================================================================
// MODELO 3D - CONTROLES DE VISTA
// ============================================================================

function initModelControls() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const modelViewer = document.querySelector('.model-showcase model-viewer');
    
    if (!modelViewer) return;
    
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover active de todos los botones
            viewButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar active al botón clickeado
            button.classList.add('active');
            
            // Cambiar órbita de la cámara
            const orbit = button.dataset.orbit;
            if (orbit) {
                modelViewer.cameraOrbit = orbit;
            }
        });
    });
}

// ============================================================================
// MODELO 3D - ROTACIÓN INTERACTIVA
// ============================================================================

function initModelInteraction() {
    const productModel = document.getElementById('product-model');
    if (!productModel) return;
    
    let isHovering = false;
    let autoRotateSpeed = 30; // grados por segundo
    
    productModel.addEventListener('mouseenter', () => {
        isHovering = true;
        productModel.autoRotate = false;
    });
    
    productModel.addEventListener('mouseleave', () => {
        isHovering = false;
        productModel.autoRotate = true;
    });
    
    // Ajustar velocidad de rotación según scroll
    window.addEventListener('scroll', () => {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        const newSpeed = 30 + (scrollPercent * 60); // De 30 a 90 grados/seg
        
        if (productModel.autoRotate) {
            productModel.rotationPerSecond = `${newSpeed}deg`;
        }
    });
}

// ============================================================================
// ZOOM EN MODELO 3D
// ============================================================================

function initModelZoom() {
    if (!CONFIG.zoom.enabled) return;
    
    const modelViewers = document.querySelectorAll('model-viewer');
    
    modelViewers.forEach(modelViewer => {
        if (!modelViewer) return;
        
        // Prevenir el comportamiento por defecto del scroll
        modelViewer.addEventListener('wheel', (e) => {
            e.preventDefault();
            
            // Calcular el cambio de escala basado en la dirección del scroll
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            targetScale = Math.max(CONFIG.zoom.minScale, Math.min(CONFIG.zoom.maxScale, targetScale + delta));
        }, { passive: false });
        
        // Animación suave del zoom
        function animateZoom() {
            // Interpolar suavemente hacia la escala objetivo
            currentScale += (targetScale - currentScale) * CONFIG.zoom.smoothing;
            
            // Aplicar la transformación de escala
            modelViewer.style.transform = `scale(${currentScale})`;
            modelViewer.style.transformOrigin = 'center center';
            
            requestAnimationFrame(animateZoom);
        }
        
        animateZoom();
        
        // También permitir zoom con gestos táctiles en móviles
        let initialDistance = 0;
        let initialScale = 1;
        
        modelViewer.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                const touch1 = e.touches[0];
                const touch2 = e.touches[1];
                initialDistance = Math.hypot(
                    touch2.clientX - touch1.clientX,
                    touch2.clientY - touch1.clientY
                );
                initialScale = currentScale;
            }
        }, { passive: false });
        
        modelViewer.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                const touch1 = e.touches[0];
                const touch2 = e.touches[1];
                const currentDistance = Math.hypot(
                    touch2.clientX - touch1.clientX,
                    touch2.clientY - touch1.clientY
                );
                
                const scaleChange = currentDistance / initialDistance;
                targetScale = Math.max(
                    CONFIG.zoom.minScale,
                    Math.min(CONFIG.zoom.maxScale, initialScale * scaleChange)
                );
            }
        }, { passive: false });
    });
}

// ============================================================================
// STATS ANIMADOS
// ============================================================================

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number, .stat-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                // Solo animar números
                if (/^\d+/.test(finalValue)) {
                    const numericValue = parseInt(finalValue);
                    const duration = 2000; // 2 segundos
                    const steps = 60;
                    const increment = numericValue / steps;
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= numericValue) {
                            target.textContent = finalValue;
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.floor(current) + finalValue.replace(/^\d+/, '');
                        }
                    }, duration / steps);
                    
                    target.dataset.animated = 'true';
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// ============================================================================
// EFECTOS DE HOVER EN CARDS
// ============================================================================

function initCardEffects() {
    const cards = document.querySelectorAll('.beneficio-card, .sabor-card, .stat-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            // Efecto de inclinación 3D
            this.style.transition = 'transform 0.1s ease';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'transform 0.3s ease';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ============================================================================
// BOTONES CTA - EFECTOS
// ============================================================================

function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.btn-primary, .cta-btn');
    
    ctaButtons.forEach(button => {
        // Efecto de ondas al hacer click
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple-effect 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Agregar animación de ripple si no existe
    if (!document.getElementById('ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes ripple-effect {
                from {
                    transform: scale(0);
                    opacity: 1;
                }
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================================================
// SCROLL PROGRESS INDICATOR
// ============================================================================

function initScrollProgress() {
    // Crear barra de progreso
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    // Actualizar progreso
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
}

// ============================================================================
// LAZY LOADING DE IMÁGENES
// ============================================================================

function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================================================
// CURSOR PERSONALIZADO (OPCIONAL)
// ============================================================================

function initCustomCursor() {
    // Solo en desktop
    if (window.innerWidth < 1024) return;
    
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        transition: transform 0.2s ease, opacity 0.2s ease;
        opacity: 0;
    `;
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    
    // Suavizar movimiento del cursor
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Efecto hover en elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, .hotspot');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = 'var(--secondary-color)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'var(--primary-color)';
        });
    });
}

// ============================================================================
// PERFORMANCE MONITORING
// ============================================================================

function initPerformanceMonitoring() {
    // Detectar FPS bajo y reducir efectos
    let lastTime = performance.now();
    let frames = 0;
    let fps = 60;
    
    function checkFPS() {
        const currentTime = performance.now();
        frames++;
        
        if (currentTime >= lastTime + 1000) {
            fps = Math.round((frames * 1000) / (currentTime - lastTime));
            frames = 0;
            lastTime = currentTime;
            
            // Si FPS es bajo, reducir efectos
            if (fps < 30) {
                console.warn('FPS bajo detectado, reduciendo efectos...');
                CONFIG.parallax.enabled = false;
                document.querySelectorAll('.light-effect').forEach(el => {
                    el.style.display = 'none';
                });
            }
        }
        
        requestAnimationFrame(checkFPS);
    }
    
    checkFPS();
}

// ============================================================================
// INICIALIZACIÓN PRINCIPAL
// ============================================================================

function init() {
    console.log('🚀 Inicializando catálogo XGO...');
    
    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
}

function initAll() {
    try {
        // Inicializar módulos
        initNavbar();
        initParallax();
        initParticles();
        initScrollAnimations();
        initModelControls();
        initModelInteraction();
        initModelZoom();
        animateStats();
        initCardEffects();
        initCTAButtons();
        initScrollProgress();
        initLazyLoading();
        initCustomCursor();
        initPerformanceMonitoring();
        
        console.log('✅ Catálogo XGO inicializado correctamente');
        
        // Ocultar loader si existe
        const loader = document.querySelector('.loader');
        if (loader) {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 300);
            }, 500);
        }
        
    } catch (error) {
        console.error('❌ Error inicializando catálogo:', error);
    }
}

// ============================================================================
// UTILIDADES
// ============================================================================

// Throttle function para optimizar eventos
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Debounce function para optimizar eventos
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Detectar si es móvil
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Detectar si soporta touch
function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// ============================================================================
// EXPORTAR PARA DEBUGGING
// ============================================================================

window.CATALOG_DEBUG = {
    config: CONFIG,
    reinit: initAll,
    toggleParallax: () => {
        CONFIG.parallax.enabled = !CONFIG.parallax.enabled;
        console.log('Parallax:', CONFIG.parallax.enabled ? 'Activado' : 'Desactivado');
    },
    toggleZoom: () => {
        CONFIG.zoom.enabled = !CONFIG.zoom.enabled;
        console.log('Zoom:', CONFIG.zoom.enabled ? 'Activado' : 'Desactivado');
    },
    resetZoom: () => {
        targetScale = 1;
        console.log('Zoom reseteado a 100%');
    },
    getZoomLevel: () => {
        return `${Math.round(currentScale * 100)}%`;
    },
    isMobile: isMobile(),
    isTouch: isTouchDevice()
};

// ============================================================================
// INICIAR
// ============================================================================

init();
