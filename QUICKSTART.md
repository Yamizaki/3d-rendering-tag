# 🚀 Quick Start - 5 Minutos

Guía rápida para tener tu cilindro 3D funcionando en menos de 5 minutos.

## Paso 1: Agrega tu Textura (2 min)

1. Consigue una imagen (recomendado 2048×1024 px)
2. Guárdala como `assets/texture.jpg`

**¿No tienes textura?** Usa cualquier imagen por ahora:
- Una foto de tu escritorio
- Un screenshot
- Un gradiente creado en Paint
- [Descarga ejemplo gratis](https://picsum.photos/2048/1024)

## Paso 2: Inicia un Servidor Local (1 min)

> ⚠️ **IMPORTANTE**: NO abras `index.html` directamente. Eso causa errores CORS.

### Opción A: Archivo Batch (MÁS FÁCIL - Windows)
1. Haz **doble-click** en `START_SERVER.bat`
2. Espera que diga "Serving HTTP"
3. Listo! ✅

### Opción B: Python (Terminal)
```bash
# En la carpeta del proyecto:
python -m http.server 8000
```

### Opción C: Node.js
```bash
npx http-server -p 8000 -c-1
```

### Opción D: PHP
```bash
php -S localhost:8000
```

### Opción E: VS Code
1. Instala extensión "Live Server"
2. Click derecho en `index.html` > "Open with Live Server"

## Paso 3: Abre en Navegador (30 seg)

Visita: `http://localhost:8000`

## Paso 4: Ajusta a tu Gusto (1 min)

Click en el botón ⚙️ (esquina superior derecha) y juega con:
- **Rotación**: Cuánto gira el cilindro
- **Desplazamiento**: Cuánto se mueve horizontalmente
- **Suavizado**: Velocidad de animación

## ✅ ¡Listo!

Scroll hacia abajo y observa el cilindro rotar y moverse.

---

## 🎨 Personalización Rápida

### Cambiar colores de fondo
En `styles.css`, línea 33:
```css
#webgl-canvas {
    background: #0a0a0a;  /* Cambia a tu color */
}
```

### Cambiar velocidad de rotación
En `main.js`, línea 46:
```javascript
rotationRange: Math.PI * 2,  // Aumenta para más rotación
```

### Desactivar auto-rotación
En el panel de debug: desmarca "Auto-rotación"

---

## 📱 Probar en Mobile

1. Busca tu IP local:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. En tu teléfono, abre:
   ```
   http://TU-IP:8000
   ```

---

## 🚢 Desplegar Online (3 min)

### Netlify (más fácil)
1. Ve a [netlify.com](https://www.netlify.com/)
2. Arrastra la carpeta del proyecto
3. ¡Listo! Obtendrás una URL pública

### Vercel
1. Instala: `npm install -g vercel`
2. Ejecuta: `vercel`
3. Sigue las instrucciones

---

## ❌ Solución de Problemas Rápida

### 🔴 Error CORS / "Access blocked"
**Causa**: Abriste `index.html` directamente  
**Solución**: Usa `START_SERVER.bat` o un servidor local  
**Lee**: `TROUBLESHOOTING.md` para más detalles

### "No veo nada"
- ✅ ¿Agregaste `assets/texture.jpg`?
- ✅ ¿Estás usando un servidor? (no `file://`)
- ✅ ¿Tu navegador soporta WebGL? (prueba Chrome)
- ✅ ¿La URL dice `http://localhost:8000`?

### "El cilindro no se mueve"
- ✅ ¿Haces scroll hacia abajo?
- ✅ Presiona F12, ¿hay errores en consola?

### "Va muy lento"
1. Click en ⚙️
2. Desmarca "Bloom Effect"
3. En `main.js`, cambia `radialSegments` a `32`

---

## 📖 Documentación Completa

Lee `README.md` para:
- Todas las opciones de configuración
- Optimización avanzada
- Ejemplos de configuración
- Guía de texturas

---

## 💡 Pro Tips

1. **Textura seamless**: Los bordes izquierdo/derecho deben conectar
2. **Mejor look**: Agrega un `normal.jpg` en assets
3. **Performance**: Reduce `radialSegments` para mobile
4. **Debugging**: Abre consola y escribe `PARALLAX_DEBUG`

---

**¿Funcionó? ¡Genial! Ahora explora y personaliza.** 🎉
**¿Problemas? Revisa README.md sección "Solución de Problemas"**
