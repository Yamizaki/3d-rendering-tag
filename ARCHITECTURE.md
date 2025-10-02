# 🏗️ Arquitectura del Proyecto

Diagrama visual de cómo funciona el sistema de parallax 3D.

## 📊 Flujo de Datos

```
┌─────────────────────────────────────────────────────────────┐
│                        USER SCROLL                           │
│                             ↓                                │
│  ┌───────────────────────────────────────────────────────┐  │
│  │   handleScroll() - Detecta posición de scroll        │  │
│  │   • Calcula scrollProgress (0-1)                     │  │
│  │   • Aplica easing (easeOutCubic)                     │  │
│  └───────────────────────────────────────────────────────┘  │
│                             ↓                                │
│  ┌───────────────────────────────────────────────────────┐  │
│  │   updateScrollAnimation()                            │  │
│  │   • targetRotation = progress * rotationRange        │  │
│  │   • targetPositionX = translation formula            │  │
│  └───────────────────────────────────────────────────────┘  │
│                             ↓                                │
│  ┌───────────────────────────────────────────────────────┐  │
│  │   animate() - Loop principal (60 FPS)                │  │
│  │   • currentRotation = lerp(current, target, 0.1)     │  │
│  │   • currentPositionX = lerp(current, target, 0.1)    │  │
│  │   • cylinder.rotation.y = currentRotation            │  │
│  │   • cylinder.position.x = currentPositionX           │  │
│  └───────────────────────────────────────────────────────┘  │
│                             ↓                                │
│  ┌───────────────────────────────────────────────────────┐  │
│  │   renderer.render(scene, camera)                     │  │
│  │   O composer.render() (con post-processing)          │  │
│  └───────────────────────────────────────────────────────┘  │
│                             ↓                                │
│                      VISUAL OUTPUT                           │
└─────────────────────────────────────────────────────────────┘
```

## 🎭 Estructura de la Escena Three.js

```
Scene
├── AmbientLight (0.4 intensity)
│   └── Color: 0xffffff
│
├── DirectionalLight (1.2 intensity) - Key Light
│   ├── Position: (5, 5, 5)
│   └── Color: 0xffffff
│
├── DirectionalLight (0.3 intensity) - Fill Light
│   ├── Position: (-3, 0, -3)
│   └── Color: 0xffffff
│
├── DirectionalLight (0.5 intensity) - Rim Light
│   ├── Position: (0, 2, -5)
│   └── Color: 0x88ccff
│
└── Cylinder Mesh
    ├── Geometry: CylinderGeometry
    │   ├── radiusTop: 1
    │   ├── radiusBottom: 1
    │   ├── height: 2
    │   ├── radialSegments: 64
    │   └── heightSegments: 1
    │
    └── Material: MeshStandardMaterial
        ├── map: texture.jpg (loaded)
        ├── normalMap: normal.jpg (optional)
        ├── metalness: 0.3
        ├── roughness: 0.7
        └── side: DoubleSide
```

## 📐 Sistema de Coordenadas

```
                    Y+ (arriba)
                    │
                    │
                    │
    Z+ (hacia ti)   │
          ↗         │
        /           │
      /        Camera (0, 0, 5)
    /               │
                    │
─────────────────────────────────── X+ (derecha)
                    │
         Cylinder   │
         (0, 0, 0)  │
                    │
                    │
                   Y- (abajo)
```

### Animación de Posición
```
Scroll 0%:   X = +4  (derecha)
Scroll 50%:  X =  0  (centro)
Scroll 100%: X = -4  (izquierda)
```

### Animación de Rotación
```
Scroll 0%:   rotation.y = 0
Scroll 50%:  rotation.y = π (180°)
Scroll 100%: rotation.y = 2π (360°)
```

## 🔄 Ciclo de Vida

```
1. INICIALIZACIÓN
   ├── checkWebGLSupport()
   │   └── Si falla → showWebGLError()
   │
   ├── initScene()
   │   ├── new THREE.Scene()
   │   ├── new THREE.PerspectiveCamera()
   │   └── new THREE.WebGLRenderer()
   │
   ├── createCylinder()
   │   ├── new THREE.CylinderGeometry()
   │   ├── TextureLoader.load(texture)
   │   ├── new THREE.MeshStandardMaterial()
   │   └── scene.add(mesh)
   │
   ├── setupLighting()
   │   └── Add lights to scene
   │
   ├── setupPostProcessing()
   │   ├── new THREE.EffectComposer()
   │   ├── RenderPass
   │   └── UnrealBloomPass
   │
   └── setupDebugControls()
       └── Event listeners

2. LOOP DE ANIMACIÓN
   ├── requestAnimationFrame(animate)
   │
   ├── Actualizar rotación (con lerp)
   ├── Actualizar posición (con lerp)
   │
   └── Render
       ├── composer.render() (si bloom enabled)
       └── renderer.render() (si bloom disabled)

3. CLEANUP (al salir)
   ├── Dispose geometries
   ├── Dispose materials
   ├── Dispose textures
   └── Dispose renderer
```

## 🎮 Sistema de Controles

```
┌──────────────────────────────────────────────────────┐
│           DEBUG PANEL (⚙️ button)                   │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Rotation Range (slider)                            │
│  ├─ onChange → CONFIG.animation.rotationRange       │
│  └─ Effect → updateScrollAnimation()                │
│                                                      │
│  Translation Amount (slider)                        │
│  ├─ onChange → CONFIG.animation.translateAmount     │
│  └─ Effect → updateScrollAnimation()                │
│                                                      │
│  Smoothing Factor (slider)                          │
│  ├─ onChange → CONFIG.animation.smoothingFactor     │
│  └─ Effect → Immediate (usado en animate loop)      │
│                                                      │
│  Auto-rotate (checkbox)                             │
│  ├─ onChange → autoRotate = checked                 │
│  └─ Effect → Adds rotation in animate()             │
│                                                      │
│  Bloom Effect (checkbox)                            │
│  ├─ onChange → bloomEnabled = checked               │
│  └─ Effect → Switches renderer in animate()         │
│                                                      │
└──────────────────────────────────────────────────────┘
```

## 📦 Estructura de Archivos

```
paralex/
│
├── 📄 index.html
│   ├── Canvas (#webgl-canvas)
│   ├── Scroll container (.scroll-container)
│   │   ├── Intro section
│   │   └── Content sections (4x)
│   ├── Debug panel
│   ├── Fallback div (#webgl-error)
│   └── Scripts
│       ├── three.min.js (CDN)
│       ├── EffectComposer.js (CDN)
│       ├── RenderPass.js (CDN)
│       ├── UnrealBloomPass.js (CDN)
│       └── main.js (local)
│
├── 🎨 styles.css
│   ├── Reset & base styles
│   ├── Canvas positioning (fixed)
│   ├── Scroll container (400vh)
│   ├── Content sections
│   ├── Debug panel styles
│   ├── Animations (@keyframes)
│   └── Media queries (responsive)
│
├── ⚙️ main.js
│   ├── CONFIG object (all parameters)
│   ├── Global variables
│   ├── WebGL detection
│   ├── Scene initialization
│   ├── Cylinder creation
│   ├── Lighting setup
│   ├── Post-processing
│   ├── Debug controls
│   ├── Animation functions
│   │   ├── easeOutCubic()
│   │   ├── lerp()
│   │   └── updateScrollAnimation()
│   ├── Event handlers
│   │   ├── handleScroll()
│   │   ├── handleResize()
│   │   ├── handleTouchStart()
│   │   └── handleTouchMove()
│   ├── animate() loop
│   ├── cleanup()
│   └── init() entry point
│
├── 📁 assets/
│   ├── texture.jpg (USER MUST ADD)
│   ├── normal.jpg (optional)
│   ├── TEXTURE_GUIDE.md
│   └── .gitkeep
│
├── 📚 Documentation
│   ├── README.md (full documentation)
│   ├── QUICKSTART.md (5-min guide)
│   ├── PROJECT_SUMMARY.md (overview)
│   └── ARCHITECTURE.md (this file)
│
└── ⚙️ Config files
    ├── package.json (npm scripts)
    ├── netlify.toml (deploy config)
    ├── .gitignore
    └── ejemplos-configuracion.js (8 presets)
```

## 🎯 Eventos del Sistema

```
WINDOW EVENTS
├── scroll
│   └── handleScroll() → updateScrollAnimation()
│
├── resize
│   └── handleResize()
│       ├── Update camera aspect
│       ├── Update renderer size
│       └── Update composer size
│
├── touchstart
│   └── handleTouchStart() → Store touchY
│
├── touchmove
│   └── handleTouchMove() → updateScrollAnimation()
│
├── beforeunload
│   └── cleanup()
│       ├── Dispose geometries
│       ├── Dispose materials
│       └── Dispose textures
│
└── DOMContentLoaded
    └── init()
        └── Start everything

DEBUG CONTROLS EVENTS
├── toggle-debug (click)
│   └── Toggle panel visibility
│
├── rotation-range (input)
│   └── Update CONFIG.animation.rotationRange
│
├── translate-range (input)
│   └── Update CONFIG.animation.translateAmount
│
├── smoothing (input)
│   └── Update CONFIG.animation.smoothingFactor
│
├── auto-rotate (change)
│   └── Toggle autoRotate flag
│
└── bloom-toggle (change)
    └── Toggle bloomEnabled flag
```

## 🔧 Funciones Clave

### Suavizado (Lerp)
```javascript
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

// Uso:
currentRotation = lerp(currentRotation, targetRotation, 0.1);
// Si current = 0 y target = 10:
// Frame 1: 0 + (10 - 0) * 0.1 = 1
// Frame 2: 1 + (10 - 1) * 0.1 = 1.9
// Frame 3: 1.9 + (10 - 1.9) * 0.1 = 2.71
// ... gradualmente llega a 10
```

### Easing
```javascript
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// t = 0.0 → 0.000 (sin movimiento)
// t = 0.5 → 0.875 (aceleración inicial rápida)
// t = 1.0 → 1.000 (desaceleración al final)
```

### Scroll Progress
```javascript
const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
scrollProgress = window.scrollY / scrollHeight;

// scrollY = 0         → progress = 0.0 (inicio)
// scrollY = mitad     → progress = 0.5 (medio)
// scrollY = scrollMax → progress = 1.0 (final)
```

## 🎨 Sistema de Renderizado

```
MODO 1: Sin Post-procesamiento
┌────────────────────────────┐
│  Scene + Camera            │
│          ↓                 │
│  renderer.render()         │
│          ↓                 │
│  Canvas Output             │
└────────────────────────────┘

MODO 2: Con Post-procesamiento (Bloom)
┌────────────────────────────┐
│  Scene + Camera            │
│          ↓                 │
│  RenderPass                │
│          ↓                 │
│  UnrealBloomPass           │
│   • Blur bright areas      │
│   • Combine with original  │
│          ↓                 │
│  composer.render()         │
│          ↓                 │
│  Canvas Output (con glow)  │
└────────────────────────────┘
```

## 📊 Performance Pipeline

```
┌─────────────────────────────────────────┐
│  OPTIMIZACIONES APLICADAS               │
├─────────────────────────────────────────┤
│                                         │
│  1. Device Pixel Ratio Limiter         │
│     └─ Math.min(devicePixelRatio, 2)   │
│        Evita renderizado ultra-HD       │
│                                         │
│  2. RequestAnimationFrame               │
│     └─ Sync con refresh rate nativo    │
│        (~60 FPS)                        │
│                                         │
│  3. Lerp Smoothing                      │
│     └─ Reduce cálculos bruscos          │
│        Distribuye trabajo               │
│                                         │
│  4. Texture Optimization                │
│     └─ RepeatWrapping + 2048x1024       │
│        Balance calidad/memoria          │
│                                         │
│  5. Geometry Cache                      │
│     └─ CylinderGeometry creado 1 vez    │
│        Reusado en cada frame            │
│                                         │
│  6. Material Efficiency                 │
│     └─ MeshStandardMaterial             │
│        PBR optimizado en GPU            │
│                                         │
│  7. Conditional Post-processing         │
│     └─ Bloom toggle para low-end        │
│        devices                          │
│                                         │
│  8. Event Throttling                    │
│     └─ Scroll calcula target            │
│        Lerp suaviza en animate()        │
│                                         │
└─────────────────────────────────────────┘
```

## 🎯 Flujo de Usuario

```
┌─────────────────────────────────────────────────┐
│ 1. Usuario abre index.html                     │
│    ├─ Browser carga HTML                       │
│    ├─ Descarga Three.js desde CDN              │
│    └─ Descarga main.js local                   │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ 2. DOMContentLoaded → init()                   │
│    ├─ Verifica WebGL support                   │
│    ├─ Inicializa escena Three.js               │
│    ├─ Carga texture.jpg                        │
│    ├─ Crea cilindro                            │
│    └─ Inicia animate() loop                    │
└─────────────────────────────────────────────────┘
                    ↓
┌─────���───────────────────────────────────────────┐
│ 3. Usuario ve cilindro estático                │
│    ├─ Intro section visible                    │
│    ├─ Cilindro en posición inicial (X=+4)      │
│    └─ Indicador de scroll (↓) visible          │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ 4. Usuario hace scroll hacia abajo             │
│    ├─ handleScroll() captura evento            │
│    ├─ Calcula scrollProgress (0→1)             │
│    ├─ Actualiza targetRotation                 │
│    └─ Actualiza targetPositionX                │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ 5. animate() aplica cambios suavemente         │
│    ├─ Lerp hacia target rotation               │
│    ├─ Lerp hacia target position               │
│    ├─ Aplica a cylinder mesh                   │
│    └─ Renderiza frame (60 FPS)                 │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ 6. Cilindro rota y se mueve                    │
│    ├─ Rotación sobre eje Y                     │
│    ├─ Traslación en eje X (derecha→izquierda)  │
│    └─ Bloom effect añade glow                  │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│ 7. Usuario puede ajustar en vivo               │
│    ├─ Click en botón ⚙️                        │
│    ├─ Ajusta sliders                           │
│    └─ Ve cambios inmediatos                    │
└─────────────────────────────────────────────────┘
```

## 🔍 Debug Flow

```
DEBUGGING CON CONSOLA

1. Abrir DevTools (F12)

2. Escribir comandos:
   > PARALLAX_DEBUG.getScrollProgress()
   → 0.3542  (progreso actual)

   > PARALLAX_DEBUG.getCurrentRotation()
   → 2.2245  (rotación en radianes)

   > PARALLAX_DEBUG.CONFIG
   → {cylinder: {...}, animation: {...}}

   > PARALLAX_DEBUG.scene.children
   → [AmbientLight, DirectionalLight, ..., Mesh]

3. Modificar en vivo:
   > PARALLAX_DEBUG.CONFIG.animation.rotationRange = Math.PI * 4
   → Ahora rota 2 vueltas completas

   > PARALLAX_DEBUG.cylinder.material.metalness = 0.8
   → Cambia metalness del material
```

---

## 📖 Referencias

### Three.js APIs Usadas
- `THREE.Scene`
- `THREE.PerspectiveCamera`
- `THREE.WebGLRenderer`
- `THREE.CylinderGeometry`
- `THREE.MeshStandardMaterial`
- `THREE.TextureLoader`
- `THREE.AmbientLight`
- `THREE.DirectionalLight`
- `THREE.EffectComposer`
- `THREE.RenderPass`
- `THREE.UnrealBloomPass`

### Web APIs Usadas
- `requestAnimationFrame`
- `window.scrollY`
- `window.innerWidth` / `innerHeight`
- `document.documentElement.scrollHeight`
- Touch Events API
- WebGL API (indirectamente vía Three.js)

---

**Esta arquitectura garantiza**:
- ✅ Performance óptimo (60 FPS)
- ✅ Suavizado de animaciones
- ✅ Código modular y mantenible
- ✅ Fácil debugging
- ✅ Mobile-friendly
- ✅ Extensible
