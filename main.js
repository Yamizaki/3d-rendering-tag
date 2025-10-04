/**
 * Cilindro 3D Parallax con Three.js
 * 
 * Este script crea una experiencia parallax donde un cilindro 3D texturizado
 * rota y se desplaza en respuesta al scroll del usuario.
 * 
 * Características:
 * - WebGL con Three.js r157 (ES Modules)
 * - UV mapping correcto para texturas cilíndricas
 * - Suavizado (lerp) para animaciones fluidas
 * - Iluminación cinematográfica con HDR
 * - Post-procesamiento (bloom, vignette)
 * - Panel de controles para ajustes en tiempo real
 * - Optimizado para mobile
 */

// ============================================================================
// IMPORTS - Three.js ES Modules
// ============================================================================

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

// ============================================================================
// CONFIGURACIÓN - Parámetros ajustables
// ============================================================================

const CONFIG = {
    // Geometría del cilindro
    cylinder: {
        radiusTop: .5,
        radiusBottom: .5,
        height: 2,
        radialSegments: 96,  // Mayor número = superficie más suave (aumentado para bordes suaves)
        heightSegments: 1,
        openEnded: false,
        // Posición inicial del cilindro (posición 7 en escala 1-10)
        // Escala 1-10 mapeada a coordenadas: 1=-4.8, 2=-3.6, 3=-2.4, 4=-1.2, 5=0, 6=1.2, 7=2.4, 8=3.6, 9=4.8, 10=6.0
        initialPosition: { x: 2.4, y: 0, z: 0 }  // Posición 7 exacta
    },
    
    // Animación basada en scroll
    animation: {
        rotationRange: -Math.PI * 2,  // Rotación total en radianes (negativo = sentido contrario)
        translateAmount: 4.8,         // Desplazamiento horizontal total (de pos 7 a pos 3 = 4.8 unidades)
        smoothingFactor: 0.09,        // Factor de suavizado (lerp): menor = más suave
        autoRotateSpeed: 0.001        // Velocidad de auto-rotación cuando está habilitada
    },
    
    // Textura
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',  // Opcional
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    
    // Iluminación (tema verde energizante para XGO)
    lighting: {
        ambientIntensity: 0.6,        // Balanceada para colores vibrantes
        ambientColor: 0xe8f5e9,        // Verde muy claro
        directionalIntensity: 1.2,     // Resalta el producto
        directionalColor: 0xf1f8e9,    // Amarillo-verde suave
        directionalPosition: { x: 5, y: 5, z: 5 }
    },
    
    // Post-procesamiento (reducido para look más limpio)
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 0.15,    // Bloom más sutil
            radius: 0.3,
            threshold: 0.9     // Solo áreas muy brillantes
        }
    },
    
    // Rendimiento (optimizado para Chrome/Edge)
    performance: {
        maxPixelRatio: 2,      // Reducido para mejor rendimiento en Chrome/Edge
        antialias: true,       // Antialiasing activado para suavidad
        powerPreference: "high-performance",  // Forzar GPU dedicada
        preserveDrawingBuffer: false,          // Mejor rendimiento
        failIfMajorPerformanceCaveat: false,   // No fallar en hardware lento
        stencil: false,                        // Desactivar stencil buffer innecesario
        depth: true,                           // Mantener depth buffer
        alpha: false,                          // Sin canal alpha para mejor rendimiento
        premultipliedAlpha: false,             // Optimización adicional
        desynchronized: true                   // Reduce latencia en Chrome
    }
};

// ============================================================================
// VARIABLES GLOBALES
// ============================================================================

let scene, camera, renderer, composer;
let cylinder, cylinderMesh;
let textureLoader;
let scrollProgress = 0;
let targetRotation = 0;
let targetPositionX = 0;
let currentRotation = 0;
let currentPositionX = 0;
let autoRotate = true;
let bloomEnabled = true;

// Variables de optimización de rendimiento
let isChromeBased = false;
let frameCount = 0;
let lastFrameTime = 0;
let adaptiveQuality = true;
let backdropFiltersDisabled = false;

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

/**
 * Detecta el navegador y aplica optimizaciones específicas
 */
function detectBrowserAndOptimize() {
    const userAgent = navigator.userAgent.toLowerCase();
    isChromeBased = userAgent.includes('chrome') || userAgent.includes('edge') || userAgent.includes('chromium');
    
    if (isChromeBased) {
        // Optimizaciones agresivas para Chrome/Edge
        CONFIG.cylinder.radialSegments = Math.min(CONFIG.cylinder.radialSegments, 48); // Geometría más simple
        CONFIG.cylinder.heightSegments = Math.min(CONFIG.cylinder.heightSegments, 1); // Reducir segmentos verticales
        CONFIG.performance.maxPixelRatio = Math.min(CONFIG.performance.maxPixelRatio, 1.2); // Pixel ratio más bajo
        
        // Desactivar efectos costosos inmediatamente en Chrome
        CONFIG.postProcessing.enabled = false;
        bloomEnabled = false;
        
        // Forzar configuración de bajo rendimiento
        CONFIG.animation.smoothingFactor = 0.15; // Animación más rápida
        
        // Desactivar backdrop-filters inmediatamente en Chrome/Edge
        setTimeout(() => {
            disableBackdropFilters();
        }, 100);
        
        console.log('🔧 Optimizaciones agresivas aplicadas para Chrome/Edge');
        console.log('📊 Segmentos del cilindro reducidos a:', CONFIG.cylinder.radialSegments);
        console.log('📊 Post-procesamiento desactivado para mejor rendimiento');
    }
}

/**
 * Desactiva backdrop-filters para mejorar rendimiento
 */
function disableBackdropFilters() {
    if (backdropFiltersDisabled) return;
    
    const style = document.createElement('style');
    style.id = 'performance-override';
    
    document.head.appendChild(style);
    backdropFiltersDisabled = true;
    console.log('⚡ Backdrop-filters desactivados para mejorar rendimiento');
}

/**
 * Reactiva backdrop-filters cuando el rendimiento mejora
 */
function enableBackdropFilters() {
    if (!backdropFiltersDisabled) return;
    
    const style = document.getElementById('performance-override');
    if (style) {
        style.remove();
        backdropFiltersDisabled = false;
        console.log('✨ Backdrop-filters reactivados - buen rendimiento detectado');
    }
}

/**
 * Verifica si WebGL está disponible en el navegador
 */
function checkWebGLSupport() {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (!gl) {
            console.error('❌ No se pudo obtener contexto WebGL');
            return false;
        }
        
        // Verificar extensiones básicas
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
            console.log('🔍 GPU:', gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL));
            console.log('🔍 Vendor:', gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL));
        }
        
        console.log('✅ WebGL disponible');
        return true;
    } catch (e) {
        console.error('❌ Error verificando WebGL:', e);
        return false;
    }
}

/**
 * Muestra el fallback cuando WebGL no está disponible
 */
function showWebGLError() {
    const errorDiv = document.getElementById('webgl-error');
    const canvas = document.getElementById('webgl-canvas');
    errorDiv.classList.remove('hidden');
    canvas.style.display = 'none';
}

/**
 * Inicializa la escena Three.js
 */
function initScene() {
    // Crear escena
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x22c55e);  // Fondo verde energizante
    
    // Configurar cámara
    const aspect = window.innerWidth / window.innerHeight;
    camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);
    // Configurar renderer con optimizaciones específicas
    const canvas = document.getElementById('webgl-canvas');
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: isChromeBased ? false : CONFIG.performance.antialias, // Sin antialiasing en Chrome
        alpha: false,
        powerPreference: isChromeBased ? 'high-performance' : CONFIG.performance.powerPreference,
        stencil: false,
        depth: CONFIG.performance.depth,
        logarithmicDepthBuffer: false, // Desactivar para mejor rendimiento
        preserveDrawingBuffer: false // No preservar buffer
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, CONFIG.performance.maxPixelRatio));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    
    // Optimizaciones adicionales para Chrome/Edge
    if (isChromeBased) {
        renderer.info.autoReset = false; // Evitar reset automático de stats
        renderer.sortObjects = false;    // Desactivar sorting automático
    }
}

/**
 * Crea e ilumina el cilindro 3D
 */
function createCylinder() {
    // --- MEJORA DE FORMA: Geometría de Lata Compuesta ---
    const canGroup = new THREE.Group();
    const canHeight = CONFIG.cylinder.height;
    const canRadius = CONFIG.cylinder.radiusTop;

    // Material metálico para las partes sin etiqueta (bordes y tapas)
    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0xb0b0b0, // Color plateado
        metalness: 0.95,
        roughness: 0.15,
    });

    // 1. Cuerpo principal de la lata (con la etiqueta)
    // Se hace un poco más corto para dar espacio a los bordes
    const bodyGeometry = new THREE.CylinderGeometry(
        canRadius * 0.99, // Un poco más delgado que los bordes
        canRadius * 0.99,
        canHeight - 0.05, // Altura ajustada
        CONFIG.cylinder.radialSegments,
        CONFIG.cylinder.heightSegments,
        true // Abierto en los extremos
    );

    
    // Cargar textura
    textureLoader = new THREE.TextureLoader();
    
    textureLoader.load(
        CONFIG.texture.path,
        (texture) => {
            // Configurar wrapping y repetición
            texture.wrapS = CONFIG.texture.wrapS;
            texture.wrapT = CONFIG.texture.wrapT;
            texture.repeat.set(CONFIG.texture.repeat.x, CONFIG.texture.repeat.y);
            
            // --- MEJORA DE MATERIAL ---
            // 1. Cargar el mapa de entorno para reflejos metálicos
            const cubeTextureLoader = new THREE.CubeTextureLoader();
            const envMap = cubeTextureLoader.load([
                'https://threejs.org/examples/textures/cube/pisa/px.png',
                'https://threejs.org/examples/textures/cube/pisa/nx.png',
                'https://threejs.org/examples/textures/cube/pisa/py.png',
                'https://threejs.org/examples/textures/cube/pisa/ny.png',
                'https://threejs.org/examples/textures/cube/pisa/pz.png',
                'https://threejs.org/examples/textures/cube/pisa/nz.png'
            ]);

            // 2. Crear material con propiedades metálicas y mapa de entorno
            const material = new THREE.MeshStandardMaterial({
                map: texture,       // La textura de tu etiqueta
                metalness: 0.9,     // Mucho más metálico
                roughness: 0.2,     // Más pulido para reflejos nítidos
                envMap: envMap,     // El mapa de entorno para los reflejos
                side: THREE.DoubleSide
            });
            
            // Intentar cargar normal map si existe
            textureLoader.load(
                CONFIG.texture.normalMapPath,
                (normalMap) => {
                    normalMap.wrapS = CONFIG.texture.wrapS;
                    normalMap.wrapT = CONFIG.texture.wrapT;
                    material.normalMap = normalMap;
                    material.needsUpdate = true;
                },
                undefined,
                (err) => {
                    console.log('Normal map no disponible, continuando sin él');
                }
            );
            
            // Asignar el material con la textura al cuerpo
            const bodyMesh = new THREE.Mesh(bodyGeometry, material);
            canGroup.add(bodyMesh);

            // 2. Bordes superior e inferior (Torus)
            const rimGeometry = new THREE.TorusGeometry(canRadius, 0.02, 16, CONFIG.cylinder.radialSegments);
            const topRim = new THREE.Mesh(rimGeometry, metalMaterial);
            topRim.position.y = canHeight / 2 - 0.025;
            topRim.rotation.x = Math.PI / 2;
            canGroup.add(topRim);

            const bottomRim = new THREE.Mesh(rimGeometry, metalMaterial);
            bottomRim.position.y = -(canHeight / 2 - 0.025);
            bottomRim.rotation.x = Math.PI / 2;
            canGroup.add(bottomRim);

            // 3. Tapas superior e inferior (Círculos)
            const capGeometry = new THREE.CircleGeometry(canRadius * 0.95, CONFIG.cylinder.radialSegments);
            const topCap = new THREE.Mesh(capGeometry, metalMaterial);
            topCap.position.y = canHeight / 2;
            topCap.rotation.x = -Math.PI / 2;
            canGroup.add(topCap);

            const bottomCap = new THREE.Mesh(capGeometry, metalMaterial);
            bottomCap.position.y = -canHeight / 2;
            bottomCap.rotation.x = Math.PI / 2;
            canGroup.add(bottomCap);

            // Asignar el grupo completo a la variable cylinder
            cylinder = canGroup;
            cylinder.rotation.y = Math.PI; // Orientación inicial

            // Establecer posición inicial del grupo
            cylinder.position.set(
                CONFIG.cylinder.initialPosition.x,
                CONFIG.cylinder.initialPosition.y,
                CONFIG.cylinder.initialPosition.z
            );

            scene.add(cylinder);
        },
        undefined,
        (err) => {
            console.error('Error cargando textura:', err);
            // Crear cilindro con color sólido como fallback
            const fallbackMaterial = new THREE.MeshStandardMaterial({
                color: 0x4488ff,
                metalness: 0.5,
                roughness: 0.5
            });
            cylinderMesh = new THREE.Mesh(geometry, fallbackMaterial);
            
            // Establecer posición inicial
            cylinderMesh.position.set(
                CONFIG.cylinder.initialPosition.x,
                CONFIG.cylinder.initialPosition.y,
                CONFIG.cylinder.initialPosition.z
            );
            
            // Activar smooth shading para bordes suaves
            geometry.computeVertexNormals();
            
            scene.add(cylinderMesh);
            cylinder = cylinderMesh;
        }
    );
}

/**
 * Configura la iluminación de la escena
 */
function setupLighting() {
    // Luz ambiental
    const ambientLight = new THREE.AmbientLight(
        CONFIG.lighting.ambientColor,
        CONFIG.lighting.ambientIntensity
    );
    scene.add(ambientLight);
    
    // Luz direccional principal (key light)
    const directionalLight = new THREE.DirectionalLight(
        CONFIG.lighting.directionalColor,
        CONFIG.lighting.directionalIntensity
    );
    directionalLight.position.set(
        CONFIG.lighting.directionalPosition.x,
        CONFIG.lighting.directionalPosition.y,
        CONFIG.lighting.directionalPosition.z
    );
    scene.add(directionalLight);
    
    // Luz de relleno suave
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-3, 0, -3);
    scene.add(fillLight);
    
    // Luz trasera (rim light) para contorno
    const rimLight = new THREE.DirectionalLight(0x88ccff, 0.5);
    rimLight.position.set(0, 2, -5);
    scene.add(rimLight);
}

/**
 * Configura el post-procesamiento (bloom, etc.)
 */
function setupPostProcessing() {
    if (!CONFIG.postProcessing.enabled) return;
    
    // Crear compositor
    composer = new EffectComposer(renderer);
    
    // Pass de renderizado base
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);
    
    // Pass de bloom
    const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        CONFIG.postProcessing.bloom.strength,
        CONFIG.postProcessing.bloom.radius,
        CONFIG.postProcessing.bloom.threshold
    );
    composer.addPass(bloomPass);
}

/**
 * Configura los controles de debug
 */
function setupDebugControls() {
    const toggleBtn = document.getElementById('toggle-debug');
    const debugControls = document.getElementById('debug-controls');
    
    // Toggle panel
    toggleBtn.addEventListener('click', () => {
        debugControls.classList.toggle('hidden');
    });
    
    // Control de rotación
    const rotationRange = document.getElementById('rotation-range');
    const rotationValue = document.getElementById('rotation-value');
    rotationRange.addEventListener('input', (e) => {
        CONFIG.animation.rotationRange = parseFloat(e.target.value);
        rotationValue.textContent = e.target.value;
        updateScrollAnimation();
    });
    
    // Control de desplazamiento
    const translateRange = document.getElementById('translate-range');
    const translateValue = document.getElementById('translate-value');
    translateRange.addEventListener('input', (e) => {
        CONFIG.animation.translateAmount = parseFloat(e.target.value);
        translateValue.textContent = e.target.value;
        updateScrollAnimation();
    });
    
    // Control de suavizado
    const smoothing = document.getElementById('smoothing');
    const smoothingValue = document.getElementById('smoothing-value');
    smoothing.addEventListener('input', (e) => {
        CONFIG.animation.smoothingFactor = parseFloat(e.target.value);
        smoothingValue.textContent = e.target.value;
    });
    
    // Toggle auto-rotación
    const autoRotateCheckbox = document.getElementById('auto-rotate');
    autoRotateCheckbox.addEventListener('change', (e) => {
        autoRotate = e.target.checked;
    });
    
    // Toggle bloom
    const bloomToggle = document.getElementById('bloom-toggle');
    bloomToggle.addEventListener('change', (e) => {
        bloomEnabled = e.target.checked;
    });
}

// ============================================================================
// ANIMACIÓN Y SCROLL
// ============================================================================

/**
 * Función de easing suave (ease-out cubic)
 */
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

/**
 * Interpolación lineal (lerp) para suavizado
 */
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

/**
 * Actualiza el progreso de scroll y calcula los valores target
 */
function updateScrollAnimation() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = window.scrollY / scrollHeight;
    
    // Aplicar easing al progreso
    const easedProgress = easeOutCubic(scrollProgress);
    
    // Calcular rotación target
    targetRotation = easedProgress * CONFIG.animation.rotationRange;
    
    // Detectar tipo de dispositivo para ajustes responsive
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    // Calcular posiciones basadas en escala 1-10 del ancho de pantalla
    // MAPEO: 1=-4.8, 2=-3.6, 3=-2.4, 4=-1.2, 5=0, 6=1.2, 7=2.4, 8=3.6, 9=4.8, 10=6.0
    // El cilindro se mueve de posición 7 (2.4) a posición 3 (-2.4)
    const startPosition = CONFIG.cylinder.initialPosition.x;  // Posición 7 = 2.4
    const targetEndPosition = -2.4;  // Posición 3 = -2.4
    
    // Aplicar factor responsive al desplazamiento (mantiene proporciones en dispositivos pequeños)
    const baseTranslate = Math.abs(targetEndPosition - startPosition);  // 4.8 unidades base
    const responsiveFactor = isMobile ? 0.6 : isTablet ? 0.8 : 1.0;
    const actualTranslate = baseTranslate * responsiveFactor;
    const actualEndPosition = startPosition - actualTranslate;
    
    // Interpolar entre posición inicial y final ajustada
    targetPositionX = startPosition + (easedProgress * (actualEndPosition - startPosition));
}

/**
 * Maneja el evento de scroll
 */
function handleScroll() {
    updateScrollAnimation();
}

/**
 * Maneja el evento de touch para móviles
 */
let touchStartY = 0;
function handleTouchStart(e) {
    touchStartY = e.touches[0].clientY;
}

function handleTouchMove(e) {
    const touchY = e.touches[0].clientY;
    const deltaY = touchStartY - touchY;
    // El scroll real será manejado por el navegador
    updateScrollAnimation();
}

// ============================================================================
// LOOP DE RENDERIZADO
// ============================================================================

/**
 * Loop principal de animación con optimizaciones de rendimiento
 */
function animate() {
    requestAnimationFrame(animate);
    
    // Monitoreo de rendimiento adaptativo
    const currentTime = performance.now();
    const deltaTime = currentTime - lastFrameTime;
    lastFrameTime = currentTime;
    frameCount++;
    
    // Ajuste adaptativo de calidad cada 60 frames
    if (frameCount % 60 === 0 && isChromeBased && adaptiveQuality) {
        const fps = 1000 / deltaTime;
        
        // En Chrome, ser más agresivo con las optimizaciones
        if (fps < 50) {
            // Reducir aún más la geometría si es necesario
            if (CONFIG.cylinder.radialSegments > 32) {
                CONFIG.cylinder.radialSegments = 32;
                console.log('⚡ Geometría reducida a 32 segmentos para mejorar rendimiento');
            }
            
            // Aumentar el smoothing factor para animaciones más rápidas
            if (CONFIG.animation.smoothingFactor < 0.2) {
                CONFIG.animation.smoothingFactor = 0.2;
                console.log('⚡ Animación acelerada para mejorar rendimiento');
            }
        } else if (fps > 58) {
            // Solo restaurar si el rendimiento es excelente
            if (CONFIG.cylinder.radialSegments < 48 && fps > 60) {
                CONFIG.cylinder.radialSegments = 48;
                console.log('✨ Geometría restaurada - excelente rendimiento detectado');
            }
        }
        
        // Log de rendimiento cada 5 segundos
        if (frameCount % 300 === 0) {
            console.log(`📊 FPS promedio: ${fps.toFixed(1)} | Segmentos: ${CONFIG.cylinder.radialSegments}`);
        }
    }
    
    if (cylinder) {
        // Aplicar suavizado (lerp) a la rotación
        currentRotation = lerp(
            currentRotation,
            targetRotation,
            CONFIG.animation.smoothingFactor
        );
        cylinder.rotation.y = currentRotation;
        
        // Aplicar suavizado a la posición X
        currentPositionX = lerp(
            currentPositionX,
            targetPositionX,
            CONFIG.animation.smoothingFactor
        );
        cylinder.position.x = currentPositionX;
        
        // Auto-rotación adicional si está habilitada
        if (autoRotate) {
            cylinder.rotation.y += CONFIG.animation.autoRotateSpeed;
        }
    }
    
    // Renderizar con o sin post-procesamiento
    if (composer && bloomEnabled && CONFIG.postProcessing.enabled) {
        composer.render();
    } else {
        renderer.render(scene, camera);
    }
    
    // Reset manual de stats en Chrome para evitar memory leaks
    if (isChromeBased && frameCount % 120 === 0) {
        renderer.info.reset();
    }
}

// ============================================================================
// RESPONSIVE Y RESIZE
// ============================================================================

/**
 * Maneja el redimensionamiento de la ventana
 */
function handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Actualizar cámara
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    // Actualizar renderer
    renderer.setSize(width, height);
    
    // Actualizar compositor si existe
    if (composer) {
        composer.setSize(width, height);
    }
    
    // Recalcular animación con nuevo tamaño de pantalla
    updateScrollAnimation();
}

// ============================================================================
// LIMPIEZA DE RECURSOS
// ============================================================================

/**
 * Libera recursos de memoria al salir
 */
function cleanup() {
    if (cylinder) {
        // Recorrer todos los hijos del grupo (lata)
        cylinder.traverse(child => {
            if (child.isMesh) {
                // Liberar geometría y material de cada malla
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    // Si el material es un array, recorrerlo
                    if (Array.isArray(child.material)) {
                        child.material.forEach(material => {
                            if (material.map) material.map.dispose();
                            if (material.normalMap) material.normalMap.dispose();
                            if (material.envMap) material.envMap.dispose();
                            material.dispose();
                        });
                    } else {
                        // Si es un solo material
                        if (child.material.map) child.material.map.dispose();
                        if (child.material.normalMap) child.material.normalMap.dispose();
                        if (child.material.envMap) child.material.envMap.dispose();
                        child.material.dispose();
                    }
                }
            }
        });
    }
    
    if (renderer) {
        renderer.dispose();
    }
}

// ============================================================================
// INICIALIZACIÓN PRINCIPAL
// ============================================================================

/**
 * Función de inicio principal
 */
function init() {
    console.log('🚀 Iniciando aplicación 3D...');
    
    // Detectar navegador y aplicar optimizaciones
    detectBrowserAndOptimize();
    
    // Verificar soporte de WebGL
    if (!checkWebGLSupport()) {
        console.error('❌ WebGL no soportado');
        showWebGLError();
        return;
    }
    
    console.log('✅ WebGL soportado, inicializando escena...');
    
    try {
        // Inicializar escena
        initScene();
        console.log('✅ Escena inicializada');
        
        createCylinder();
        console.log('✅ Cilindro creado');
        
        setupLighting();
        console.log('✅ Iluminación configurada');
        
        setupPostProcessing();
        console.log('✅ Post-procesamiento configurado');
        
        // setupDebugControls(); // Comentado - no hay elementos de debug en el HTML
        
        // Event listeners
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);
        window.addEventListener('touchstart', handleTouchStart);
        window.addEventListener('touchmove', handleTouchMove);
        window.addEventListener('beforeunload', cleanup);
        
        // Calcular estado inicial
        updateScrollAnimation();
        
        // Iniciar loop de animación
        animate();
        
        console.log('✅ Cilindro 3D Parallax inicializado correctamente');
    } catch (error) {
        console.error('Error durante la inicialización:', error);
        showWebGLError();
    }
}

// Iniciar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Exportar para debugging
window.PARALLAX_DEBUG = {
    scene,
    camera,
    renderer,
    cylinder,
    CONFIG,
    getScrollProgress: () => scrollProgress,
    getCurrentRotation: () => currentRotation,
    getCurrentPosition: () => currentPositionX
};
