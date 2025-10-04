# Catálogo XGO - Funcionalidad de Zoom

## ✨ Funcionalidad de Zoom Implementada

Se ha agregado una funcionalidad de **zoom interactivo** para el modelo 3D de la lata de energizante.

### 🖱️ Cómo Usar el Zoom

#### En Desktop:
- **Acercar**: Gira la rueda del mouse hacia arriba sobre el modelo 3D
- **Alejar**: Gira la rueda del mouse hacia abajo sobre el modelo 3D
- El zoom es suave y fluido con interpolación

#### En Móvil/Tablet:
- **Acercar/Alejar**: Usa el gesto de pellizcar (pinch) con dos dedos sobre el modelo 3D
- El zoom responde a gestos táctiles nativos

### ⚙️ Configuración

El zoom se puede personalizar en `catalog.js`:

```javascript
zoom: {
    enabled: true,        // Activar/desactivar zoom
    minScale: 0.8,       // Escala mínima (80%)
    maxScale: 2.0,       // Escala máxima (200%)
    smoothing: 0.15      // Suavizado del zoom (0-1)
}
```

### 🎮 Controles de Debug

Abre la consola del navegador y usa estos comandos:

```javascript
// Ver nivel de zoom actual
CATALOG_DEBUG.getZoomLevel()

// Resetear zoom a 100%
CATALOG_DEBUG.resetZoom()

// Activar/desactivar zoom
CATALOG_DEBUG.toggleZoom()

// Ver configuración completa
CATALOG_DEBUG.config
```

### 🎨 Características

- ✅ **Zoom suave** con interpolación lineal
- ✅ **Límites configurables** (80% - 200%)
- ✅ **Indicador visual** que aparece después de 2 segundos
- ✅ **Soporte táctil** para dispositivos móviles
- ✅ **Cursor personalizado** (zoom-in)
- ✅ **Optimizado** con `will-change` para mejor rendimiento
- ✅ **Responsive** con mensajes adaptados por dispositivo

### 📱 Responsive

- **Desktop**: "🔍 Usa la rueda del mouse para hacer zoom"
- **Móvil**: "🔍 Pellizca para hacer zoom"

### 🔧 Archivos Modificados

1. **catalog.js**
   - Agregada función `initModelZoom()`
   - Variables de control de zoom
   - Soporte para eventos wheel y touch
   - Controles de debug

2. **catalog.css**
   - Estilos de transición para el zoom
   - Indicador visual animado
   - Cursor personalizado
   - Estilos responsive

### 💡 Notas Técnicas

- El zoom se aplica mediante `transform: scale()` para mejor rendimiento
- Usa `requestAnimationFrame` para animaciones fluidas
- Previene el scroll de página mientras se hace zoom en el modelo
- Compatible con todos los navegadores modernos
- No interfiere con los controles nativos de `model-viewer`

### 🚀 Próximas Mejoras Posibles

- [ ] Botones +/- para zoom manual
- [ ] Doble clic para resetear zoom
- [ ] Zoom con teclado (+/- keys)
- [ ] Indicador de nivel de zoom en pantalla
- [ ] Límites de zoom por dispositivo
