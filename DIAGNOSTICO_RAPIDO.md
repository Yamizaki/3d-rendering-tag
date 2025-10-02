# 🔍 Diagnóstico: Solo se ve imagen estática

## Problema Identificado

Si solo ves la imagen `texture.jpg` en toda la pantalla (sin el cilindro 3D rotando), hay varias causas posibles:

---

## ✅ Solución Aplicada

He corregido el **HTML que tenía la etiqueta `<body>` faltante**.

### Antes:
```html
</head>
    <!-- WebGL Canvas -->
```

### Ahora:
```html
</head>
<body>
    <!-- WebGL Canvas -->
```

---

## 🔄 Pasos Inmediatos

1. **Guarda todos los archivos** (Ctrl + S)
2. **Cierra el navegador completamente**
3. **Recarga el servidor** (cierra terminal y ejecuta de nuevo):
   ```bash
   python -m http.server 8000
   ```
4. **Abre de nuevo**: `http://localhost:8000`
5. **Presiona Ctrl + Shift + R** (recarga forzada sin caché)

---

## 🧪 Verificar en Consola

Abre la consola del navegador (F12) y busca:

### ✅ Lo que DEBES ver:
```
✅ Cilindro 3D Parallax inicializado correctamente
```

### ❌ Errores Comunes:

#### Error 1: "Cannot read properties of null"
**Causa**: JavaScript se carga antes del DOM  
**Solución**: Ya está corregido con `<body>`

#### Error 2: "Failed to fetch module"
**Causa**: Problema con ES Modules o CDN  
**Solución**: Verifica conexión a internet

#### Error 3: "Cannot find module 'three'"
**Causa**: Import map no funciona  
**Solución**: Verifica que el script type="importmap" esté antes de main.js

#### Error 4: Ningún error pero no funciona
**Causa**: Caché del navegador  
**Solución**: Ctrl + Shift + R (recarga forzada)

---

## 🎯 Checklist de Verificación

Verifica paso a paso:

- [ ] ¿Usas `http://localhost:8000` (no file://)?
- [ ] ¿Existe `assets/texture.jpg`?
- [ ] ¿La consola (F12) muestra errores rojos?
- [ ] ¿Hiciste Ctrl + Shift + R (recarga sin caché)?
- [ ] ¿Tienes conexión a internet? (para CDN de Three.js)
- [ ] ¿El HTML tiene `<body>` y cierra con `</body>`?

---

## 🔧 Soluciones por Síntoma

### Síntoma 1: Solo veo la imagen texture.jpg estática
**Causa probable**: WebGL no se inició  
**Solución**:
1. Abre consola (F12)
2. Busca errores rojos
3. Verifica que diga "inicializado correctamente"
4. Recarga con Ctrl + Shift + R

### Síntoma 2: Pantalla negra / No veo nada
**Causa probable**: Textura no carga  
**Solución**:
1. Verifica que exista `assets/texture.jpg`
2. Si no existe, copia `assets/normal.jpg` a `assets/texture.jpg`

### Síntoma 3: Veo el cilindro pero no rota
**Causa probable**: JavaScript funcionando, scroll no detecta  
**Solución**:
1. Verifica que puedas hacer scroll (debe haber altura)
2. Abre consola y escribe: `PARALLAX_DEBUG.getScrollProgress()`
3. Haz scroll, el número debe cambiar

### Síntoma 4: Error "Access blocked by CORS"
**Causa probable**: No usas servidor local  
**Solución**:
1. Cierra el archivo si lo abriste directamente
2. Ejecuta `python -m http.server 8000`
3. Abre `http://localhost:8000`

---

## 🧪 Test Manual Rápido

Abre consola (F12) y ejecuta estos comandos uno por uno:

```javascript
// 1. Verificar que Three.js esté disponible
console.log(PARALLAX_DEBUG);
// Debe mostrar: Object {scene: ..., camera: ..., ...}

// 2. Verificar escena
console.log(PARALLAX_DEBUG.scene);
// Debe mostrar: Scene {children: Array(4), ...}

// 3. Verificar cilindro
console.log(PARALLAX_DEBUG.cylinder);
// Debe mostrar: Mesh {geometry: ..., material: ...}

// 4. Verificar textura
console.log(PARALLAX_DEBUG.cylinder.material.map);
// Debe mostrar: Texture {image: ..., ...}

// 5. Test de rotación manual
PARALLAX_DEBUG.cylinder.rotation.y += 0.5;
// El cilindro debe rotar visualmente
```

Si alguno falla, indica dónde está el problema.

---

## 🚑 Solución de Emergencia

Si nada funciona, resetea el proyecto:

### Paso 1: Verifica archivos críticos
```bash
# En la carpeta del proyecto
dir  # Windows
ls   # Mac/Linux
```

Debes ver:
- ✅ index.html
- ✅ main.js
- ✅ styles.css
- ✅ assets/texture.jpg

### Paso 2: Verifica el servidor
```bash
# Detén el servidor (Ctrl + C)
# Inicia de nuevo
python -m http.server 8000
```

### Paso 3: Limpia caché
1. Abre navegador
2. F12 (DevTools)
3. Click derecho en botón de recarga
4. Selecciona "Empty Cache and Hard Reload"

### Paso 4: Prueba en navegador diferente
- Si usas Chrome, prueba Firefox
- Si usas Firefox, prueba Chrome

---

## 📊 Código de Diagnóstico

Copia y pega esto en la consola (F12) para diagnóstico completo:

```javascript
console.log('=== DIAGNÓSTICO XGO ===');
console.log('1. Three.js disponible:', typeof PARALLAX_DEBUG !== 'undefined' ? '✅' : '❌');
console.log('2. Escena inicializada:', PARALLAX_DEBUG?.scene ? '✅' : '❌');
console.log('3. Cilindro creado:', PARALLAX_DEBUG?.cylinder ? '✅' : '❌');
console.log('4. Textura cargada:', PARALLAX_DEBUG?.cylinder?.material?.map ? '✅' : '❌');
console.log('5. Canvas presente:', document.getElementById('webgl-canvas') ? '✅' : '❌');
console.log('6. Scroll funciona:', document.documentElement.scrollHeight > window.innerHeight ? '✅' : '❌');
console.log('======================');
```

---

## 🎯 Resultado Esperado

Después de recargar con Ctrl + Shift + R, deberías ver:

1. ✅ **Fondo verde menta** (#d4f1d4)
2. ✅ **Cilindro 3D** con la textura de XGO en el centro
3. ✅ **Texto "XGO Energizante"** arriba
4. ✅ **Al hacer scroll**: El cilindro rota y se mueve horizontalmente
5. ✅ **Secciones con información** del producto
6. ✅ **Botón ⚙️** en la esquina superior derecha

---

## 💡 Si TODO Falla

Revisa este archivo específico:

**index.html** - Línea 10 debe tener:
```html
<body>
```

**index.html** - Línea 111 debe tener:
```html
</body>
```

**main.js** - Líneas 21-24 deben tener:
```javascript
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
```

---

## 📞 Información para Soporte

Si necesitas ayuda adicional, comparte:

1. ✅ Navegador y versión (ej: Chrome 120)
2. ✅ Sistema operativo (Windows/Mac/Linux)
3. ✅ Errores en consola (F12, pestaña Console)
4. ✅ URL que usas (`http://localhost:8000` o `file://...`)
5. ✅ Resultado del código de diagnóstico de arriba

---

**Recarga ahora con Ctrl + Shift + R y abre la consola (F12) para ver si hay errores.** 🔍
