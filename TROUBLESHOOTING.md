# 🔧 Solución de Problemas

Guía rápida para resolver los errores más comunes.

---

## 🔴 Error: CORS Policy / ERR_FAILED

### Síntoma
```
Access to script at 'file:///C:/Users/.../main.js' from origin 'null' 
has been blocked by CORS policy
```

### Causa
Estás abriendo `index.html` **directamente** (doble-click), lo que usa el protocolo `file://`.

Los navegadores **bloquean** peticiones entre archivos locales por seguridad (CORS = Cross-Origin Resource Sharing).

### ✅ Solución: Usar Servidor Local

**NO HAGAS**: Doble-click en `index.html`  
**SÍ HAZLO**: Iniciar un servidor local

#### Opción 1: Python (MÁS FÁCIL) ✨

```bash
# En la carpeta del proyecto:
python -m http.server 8000
```

Luego abre: **http://localhost:8000**

#### Opción 2: Node.js

```bash
npx http-server -p 8000 -c-1
```

Luego abre: **http://localhost:8000**

#### Opción 3: VS Code Live Server

1. Instala extensión **"Live Server"**
2. Click derecho en `index.html`
3. Selecciona **"Open with Live Server"**
4. Se abrirá automáticamente en el navegador

#### Opción 4: PHP

```bash
php -S localhost:8000
```

Luego abre: **http://localhost:8000**

### ⚠️ Importante
- La URL debe empezar con `http://` (no `file://`)
- Mantén la terminal abierta mientras trabajas
- Para detener: `Ctrl + C` en la terminal

---

## 🖼️ Error: texture.jpg Not Found

### Síntoma
```
GET file:///C:/Users/.../assets/texture.jpg net::ERR_FILE_NOT_FOUND
```

### Causa
No has agregado la textura del cilindro.

### ✅ Solución

1. **Consigue una imagen**:
   - Dimensiones: 2048×1024 px (recomendado)
   - Formato: JPG o PNG
   - Puede ser cualquier imagen por ahora

2. **Guárdala como**:
   ```
   assets/texture.jpg
   ```

3. **Recarga la página** (Ctrl + F5)

### Opciones Rápidas

**A) Descargar imagen de prueba**:
```bash
# En la carpeta assets/
curl -o texture.jpg https://picsum.photos/2048/1024
```

**B) Usar una foto propia**:
- Redimensiona a 2048×1024 (o similar con ratio 2:1)
- Guarda como `assets/texture.jpg`

**C) Crear una temporal**:
- Abre Paint/Photoshop/GIMP
- Crea un canvas 2048×1024
- Agrega texto o colores
- Guarda como `assets/texture.jpg`

Ver `assets/TEXTURE_GUIDE.md` para más detalles.

---

## ⚠️ Warning: Three.js Deprecated (SOLUCIONADO)

### Síntoma
```
Scripts "build/three.js" are deprecated with r150+
```

### ✅ Ya está solucionado
El proyecto ahora usa **ES Modules** (formato moderno).

Si aún ves este warning:
1. Asegúrate de tener la última versión de los archivos
2. Recarga con `Ctrl + Shift + R` (forzar recarga)

---

## 🖤 Cilindro Aparece Negro

### Causas posibles

#### 1. Textura no cargó
- Verifica que `assets/texture.jpg` existe
- Abre consola (F12) y busca errores
- El cilindro usará un color azul (#4488ff) si la textura falla

#### 2. Iluminación muy baja
**Solución temporal**:
- Click en botón ⚙️ (esquina superior derecha)
- En `main.js`, aumenta:
  ```javascript
  ambientIntensity: 1.0  // Era 0.4
  ```

---

## 🐌 Rendimiento Lento / Lag

### En Desktop

#### Causa: Post-procesamiento pesado
**Solución**:
1. Click en ⚙️
2. Desmarca "Bloom Effect"

#### Causa: Demasiados segmentos
En `main.js`, línea ~36:
```javascript
radialSegments: 32,  // Era 64
```

### En Mobile

#### Usa configuración optimizada
En `main.js`, reemplaza `CONFIG` con:

```javascript
const CONFIG = {
    cylinder: {
        radialSegments: 32  // Menos segmentos
    },
    performance: {
        maxPixelRatio: 1,   // Sin retina
        antialias: false     // Sin antialiasing
    },
    postProcessing: {
        enabled: false       // Sin bloom
    }
    // ... resto igual
};
```

O copia `CONFIG_MOBILE` desde `ejemplos-configuracion.js`

---

## 🔄 Cilindro No Se Mueve al Scrollear

### Causas

#### 1. No hay suficiente altura
Verifica que en `styles.css` exista:
```css
.scroll-container {
    min-height: 400vh;  /* 4x la altura de viewport */
}
```

#### 2. Debug para verificar
Abre consola (F12) y escribe:
```javascript
PARALLAX_DEBUG.getScrollProgress()
```

Haz scroll y verifica que el número cambia (0.0 → 1.0)

#### 3. JavaScript no está cargando
- Verifica que usas un servidor local (no file://)
- Abre consola y busca errores rojos

---

## 📱 No Funciona en Mobile

### Verificaciones

1. **¿Usas servidor local?**
   - Busca tu IP local:
     ```bash
     ipconfig  # Windows
     ifconfig  # Mac/Linux
     ```
   - En el teléfono abre: `http://TU-IP:8000`

2. **¿WebGL disponible?**
   - Algunos móviles antiguos no soportan WebGL
   - Debería aparecer un fallback automático

3. **¿Performance bajo?**
   - Usa `CONFIG_MOBILE` de `ejemplos-configuracion.js`

---

## 🔍 Debug Avanzado

### Consola del Navegador (F12)

#### Ver estado actual
```javascript
PARALLAX_DEBUG.CONFIG                  // Configuración completa
PARALLAX_DEBUG.getScrollProgress()     // Progreso scroll (0-1)
PARALLAX_DEBUG.getCurrentRotation()    // Rotación actual (rad)
PARALLAX_DEBUG.getCurrentPosition()    // Posición X
```

#### Ver escena Three.js
```javascript
PARALLAX_DEBUG.scene                   // Escena completa
PARALLAX_DEBUG.scene.children          // Array de objetos (luces, mesh)
PARALLAX_DEBUG.camera                  // Cámara
PARALLAX_DEBUG.renderer                // Renderer
PARALLAX_DEBUG.cylinder                // Mesh del cilindro
```

#### Modificar en vivo
```javascript
// Cambiar rotación máxima
PARALLAX_DEBUG.CONFIG.animation.rotationRange = Math.PI * 4;

// Cambiar metalness
PARALLAX_DEBUG.cylinder.material.metalness = 0.8;

// Cambiar color de luz ambiente
PARALLAX_DEBUG.scene.children[0].color.setHex(0xff0000);
```

---

## 🌐 Problemas de Deploy

### Netlify

#### Error: "Page not found"
**Causa**: Configuración de redireccionamiento  
**Solución**: Ya incluido en `netlify.toml`

#### Textura no carga en producción
**Causa**: Ruta incorrecta  
**Solución**: Verifica que `assets/texture.jpg` está en el proyecto

### Vercel

#### Build fails
**Causa**: No hay proceso de build  
**Solución**: Es un sitio estático, no necesita build

### GitHub Pages

#### 404 errors
**Causa**: Rutas absolutas  
**Solución**: Todas las rutas en el proyecto son relativas

---

## 🆘 Checklist General

Cuando algo no funciona, verifica:

- [ ] ¿Usas servidor local? (`http://localhost:8000`)
- [ ] ¿Existe `assets/texture.jpg`?
- [ ] ¿Abriste consola (F12) para ver errores?
- [ ] ¿El navegador soporta WebGL? (prueba Chrome)
- [ ] ¿Tienes conexión a internet? (para CDN de Three.js)
- [ ] ¿Recargaste con Ctrl + F5? (forzar recarga)

---

## 📞 Aún Tienes Problemas

1. **Abre consola** (F12)
2. **Copia el error completo**
3. **Verifica**:
   - ¿Qué navegador y versión?
   - ¿Desktop o mobile?
   - ¿Qué paso seguiste?
4. **Revisa**:
   - `README.md` - Documentación completa
   - `QUICKSTART.md` - Guía de 5 minutos
   - `assets/TEXTURE_GUIDE.md` - Problemas con texturas

---

## ✅ Casos de Éxito

### ¿Cómo sé que funciona?

1. ✅ No hay errores en consola (F12)
2. ✅ Ves el cilindro 3D en el centro
3. ✅ Al scrollear, el cilindro rota y se mueve
4. ✅ El botón ⚙️ abre el panel de controles
5. ✅ FPS aceptable (>30 en mobile, >60 en desktop)

---

**¿Solucionado?** ¡Genial! Ahora personaliza tu cilindro en `main.js` 🎉  
**¿Aún no?** Revisa la sección específica arriba o contacta soporte.
