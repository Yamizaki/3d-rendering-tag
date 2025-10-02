# Cilindro 3D Parallax con Three.js

Experiencia parallax interactiva donde un cilindro 3D texturizado rota y se desplaza en respuesta al scroll del usuario. Implementado con WebGL y Three.js para máximo realismo y rendimiento.

## 🎯 Características

- ✅ **WebGL real** con Three.js r157
- ✅ **UV mapping correcto** para texturas cilíndricas
- ✅ **Animación suavizada** con interpolación lineal (lerp)
- ✅ **Iluminación cinematográfica** (ambiente + direccional + rim light)
- ✅ **Post-procesamiento** (bloom, tone mapping)
- ✅ **Panel de debug** para ajustes en tiempo real
- ✅ **Totalmente responsivo** (mobile-first)
- ✅ **Fallback** para navegadores sin WebGL
- ✅ **Optimizado para rendimiento** en dispositivos móviles

## 📦 Estructura del Proyecto

```
paralex/
├── index.html              # Estructura HTML
├── main.js                 # Lógica Three.js y animación
├── styles.css              # Estilos y responsive
├── README.md               # Esta documentación
└── assets/
    ├── texture.jpg         # Textura principal del cilindro (2048x1024 recomendado)
    └── normal.jpg          # Normal map opcional para relieve
```

## 🚀 Inicio Rápido

> ⚠️ **IMPORTANTE**: NO abras `index.html` directamente (doble-click). Debes usar un servidor local para evitar errores CORS.

### Opción 1: Servidor Local Simple (RECOMENDADO)

**Windows**: Haz doble-click en `START_SERVER.bat`

**O manualmente en terminal**:

```bash
# Con Python 3 (más común)
python -m http.server 8000

# Con Python 2
python -m SimpleHTTPServer 8000

# Con Node.js (npx)
npx http-server -p 8000 -c-1

# Con PHP
php -S localhost:8000
```

Luego abre en tu navegador: **`http://localhost:8000`**

### Opción 1B: VS Code Live Server

1. Instala la extensión **"Live Server"**
2. Click derecho en `index.html` → **"Open with Live Server"**
3. Se abrirá automáticamente

### Opción 2: Despliegue en Netlify/Vercel

#### Netlify
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Desplegar
netlify deploy --prod
```

#### Vercel
```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel --prod
```

O simplemente arrastra la carpeta del proyecto a la web de [Netlify](https://app.netlify.com/drop) o conecta tu repositorio de GitHub.

## 🎨 Reemplazar la Textura

### Requisitos de la Textura

1. **Dimensiones recomendadas**: 2048×1024 píxeles (ratio 2:1)
2. **Formato**: JPG o PNG
3. **Diseño**: La imagen debe ser cilíndrica (pensada para envolverse)

### Pasos

1. Coloca tu imagen en `assets/texture.jpg`
2. Si tienes un normal map, colócalo en `assets/normal.jpg`
3. Ajusta los parámetros en `main.js` si es necesario:

```javascript
// En main.js, línea ~30
texture: {
    path: 'assets/texture.jpg',
    normalMapPath: 'assets/normal.jpg',  // Opcional
    repeat: { x: 1, y: 1 },
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.ClampToEdgeWrapping
}
```

### Ajustar Repetición de Textura

Si tu textura se ve estirada o comprimida:

```javascript
repeat: { x: 2, y: 1 }  // Repetir 2 veces horizontalmente
```

## ⚙️ Parámetros Configurables

Todos los parámetros principales están en el objeto `CONFIG` al inicio de `main.js`:

### Geometría del Cilindro

```javascript
cylinder: {
    radiusTop: 1,           // Radio superior
    radiusBottom: 1,        // Radio inferior
    height: 2,              // Altura del cilindro
    radialSegments: 64,     // Segmentos radiales (más = más suave)
    heightSegments: 1,      // Segmentos de altura
    openEnded: false        // Cilindro abierto o cerrado
}
```

**Nota**: Aumenta `radialSegments` a 128 para superficies ultra-suaves, pero considera el impacto en rendimiento.

### Animación

```javascript
animation: {
    rotationRange: Math.PI * 2,  // Rotación total (radianes)
    translateAmount: 4,           // Desplazamiento horizontal
    smoothingFactor: 0.1,         // Suavizado lerp (0.01-0.3)
    autoRotateSpeed: 0.001        // Velocidad auto-rotación
}
```

**Valores comunes**:
- `rotationRange`: 
  - `Math.PI * 2` = 360° (una vuelta completa)
  - `Math.PI * 4` = 720° (dos vueltas)
  - `Math.PI` = 180° (media vuelta)
- `smoothingFactor`:
  - `0.05` = muy suave (lento)
  - `0.1` = balanceado
  - `0.2` = rápido

### Iluminación

```javascript
lighting: {
    ambientIntensity: 0.4,      // Intensidad luz ambiente
    ambientColor: 0xffffff,     // Color luz ambiente
    directionalIntensity: 1.2,  // Intensidad luz direccional
    directionalColor: 0xffffff, // Color luz direccional
    directionalPosition: { x: 5, y: 5, z: 5 }
}
```

**Tips para looks diferentes**:
- **Look cálido**: `ambientColor: 0xffd4a3`
- **Look frío**: `ambientColor: 0xa3d4ff`
- **Look dramático**: Reduce `ambientIntensity` a 0.2 y aumenta `directionalIntensity` a 2.0

### Post-procesamiento

```javascript
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.3,    // Intensidad bloom (0-3)
        radius: 0.4,      // Radio bloom (0-1)
        threshold: 0.85   // Umbral bloom (0-1)
    }
}
```

## 🎮 Controles de Debug

El panel de debug (botón ⚙️ en la esquina superior derecha) permite ajustar parámetros en tiempo real:

- **Rotación**: Controla cuánto rota el cilindro durante el scroll
- **Desplazamiento**: Controla cuánto se mueve horizontalmente
- **Suavizado**: Ajusta la velocidad de interpolación
- **Auto-rotación**: Toggle para rotación automática continua
- **Bloom Effect**: Activa/desactiva el efecto de bloom

## 📱 Optimización Mobile

### Rendimiento

El proyecto ya incluye optimizaciones mobile:

```javascript
performance: {
    maxPixelRatio: 2,  // Limita pixel ratio en pantallas retina
    antialias: true    // Cambia a false si necesitas más FPS
}
```

### Ajustes para Dispositivos Lentos

Si la experiencia es lenta en mobile, prueba:

1. Reducir `radialSegments` a 32:
```javascript
radialSegments: 32
```

2. Desactivar post-procesamiento:
```javascript
postProcessing: {
    enabled: false
}
```

3. Desactivar antialiasing:
```javascript
performance: {
    antialias: false
}
```

4. Reducir resolución de textura a 1024×512

### Touch Controls

Los gestos touch funcionan automáticamente:
- **Scroll**: Desliza verticalmente para animar el cilindro
- Los eventos están optimizados para no interferir con el scroll nativo

## 🛠️ Solución de Problemas

> 📖 **Guía completa**: Ver `TROUBLESHOOTING.md` para soluciones detalladas

### 🔴 Error CORS / "Access blocked by CORS policy"

**Síntoma**: Errores en consola sobre CORS policy o archivos bloqueados

**Causa**: Estás abriendo `index.html` directamente (doble-click), usando protocolo `file://`

**Solución**:
1. **Windows**: Ejecuta `START_SERVER.bat`
2. **O inicia servidor manualmente**: `python -m http.server 8000`
3. **Abre**: `http://localhost:8000` (NO file://)

### La textura no carga

1. Verifica que `assets/texture.jpg` existe
2. Abre la consola del navegador (F12) y busca errores
3. Verifica que estás usando un servidor local (no `file://`)

### El cilindro aparece negro

- **Causa**: Problema con iluminación o textura
- **Solución**: Abre el panel de debug y verifica que la textura cargó. Si sigue negro, aumenta `ambientIntensity` a 1.0

### El cilindro no se mueve al hacer scroll

1. Verifica que hay suficiente contenido para scroll (mínimo 400vh)
2. Abre la consola y escribe: `PARALLAX_DEBUG.getScrollProgress()`
3. Si devuelve un número al hacer scroll, el tracking funciona

### Performance lento en mobile

1. Reduce `radialSegments` a 32
2. Desactiva `postProcessing.enabled`
3. Reduce resolución de textura
4. Desactiva `antialias`

### WebGL no disponible

El proyecto muestra automáticamente un fallback con la textura estática. Esto ocurre cuando:
- El navegador no soporta WebGL
- WebGL está deshabilitado
- GPU no es compatible

## 🎨 Ejemplos de Configuración

### Rotación rápida y dramática

```javascript
animation: {
    rotationRange: Math.PI * 4,  // 2 vueltas completas
    translateAmount: 6,
    smoothingFactor: 0.15
}
```

### Look épico con bloom intenso

```javascript
lighting: {
    ambientIntensity: 0.2,
    directionalIntensity: 2.0
},
postProcessing: {
    bloom: {
        strength: 1.5,
        radius: 0.8,
        threshold: 0.6
    }
}
```

### Performance máximo (mobile)

```javascript
cylinder: {
    radialSegments: 32
},
performance: {
    maxPixelRatio: 1,
    antialias: false
},
postProcessing: {
    enabled: false
}
```

## 🔧 Debugging Avanzado

### Consola del Navegador

El proyecto exporta un objeto de debug global:

```javascript
// En la consola del navegador
PARALLAX_DEBUG.getScrollProgress()     // Ver progreso de scroll (0-1)
PARALLAX_DEBUG.getCurrentRotation()    // Ver rotación actual (radianes)
PARALLAX_DEBUG.getCurrentPosition()    // Ver posición X actual
PARALLAX_DEBUG.scene                   // Acceder a la escena Three.js
PARALLAX_DEBUG.camera                  // Acceder a la cámara
PARALLAX_DEBUG.CONFIG                  // Ver configuración actual
```

### Modificar en Vivo

```javascript
// Cambiar rotación máxima en vivo
PARALLAX_DEBUG.CONFIG.animation.rotationRange = Math.PI * 3;

// Cambiar intensidad de luz
PARALLAX_DEBUG.scene.children[0].intensity = 0.8;
```

## 📋 Checklist de Despliegue

- [ ] Textura `assets/texture.jpg` agregada (2048×1024)
- [ ] Normal map `assets/normal.jpg` agregado (opcional)
- [ ] Parámetros ajustados en `main.js`
- [ ] Probado en navegador local
- [ ] Probado en mobile (Chrome/Safari)
- [ ] Verificado fallback sin WebGL
- [ ] Performance aceptable (>30 FPS)
- [ ] Readme actualizado con información específica del proyecto

## 📚 Recursos Adicionales

### Three.js
- [Documentación oficial](https://threejs.org/docs/)
- [Ejemplos](https://threejs.org/examples/)
- [UV Mapping Guide](https://threejs.org/docs/#api/en/textures/Texture)

### Texturas
- [Poly Haven](https://polyhaven.com/) - Texturas PBR gratuitas
- [TextureHaven](https://texturehaven.com/) - HDRIs y texturas
- [CC0 Textures](https://cc0textures.com/) - Texturas libres

### Normal Maps
- [NormalMap Online](https://cpetry.github.io/NormalMap-Online/) - Generar normal maps
- [AwesomeBump](https://github.com/kmkolasinski/AwesomeBump) - Generador de mapas

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de usar, modificar y distribuir.

## 🤝 Contribuciones

¿Encontraste un bug o tienes una mejora? ¡Las contribuciones son bienvenidas!

---

**Hecho con ❤️ usando Three.js y WebGL**
