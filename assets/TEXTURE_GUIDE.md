# Guía de Texturas

Esta carpeta debe contener las texturas para el cilindro 3D.

## 📁 Archivos Requeridos

### texture.jpg (REQUERIDO)
- **Dimensiones recomendadas**: 2048×1024 píxeles
- **Ratio**: 2:1 (ancho:alto)
- **Formato**: JPG o PNG
- **Descripción**: Textura principal que se envolverá alrededor del cilindro

### normal.jpg (OPCIONAL)
- **Dimensiones**: Igual que texture.jpg (2048×1024)
- **Formato**: JPG o PNG
- **Descripción**: Normal map para agregar relieve y profundidad

## 🎨 Cómo Crear una Textura Cilíndrica

### Método 1: Fotografía Panorámica

1. Toma una foto panorámica horizontal (360°)
2. Redimensiona a 2048×1024
3. Guarda como `texture.jpg`

### Método 2: Diseño Plano en Photoshop/GIMP

1. Crea un lienzo de 2048×1024 px
2. Diseña tu textura sabiendo que:
   - El lado izquierdo conectará con el derecho (seamless)
   - La parte superior e inferior del cilindro estarán en los bordes superior/inferior
3. **Tip**: Usa filtro Offset (50% horizontal) para verificar que sea seamless

### Método 3: Usar Texturas Gratuitas

#### Recursos Recomendados:
- **Poly Haven**: https://polyhaven.com/
- **Texture Haven**: https://texturehaven.com/
- **CC0 Textures**: https://cc0textures.com/

## 🔧 Generar Normal Map

Si tienes una textura pero no un normal map:

### Online (Fácil):
1. Ve a: https://cpetry.github.io/NormalMap-Online/
2. Sube tu `texture.jpg`
3. Ajusta la intensidad (strength: 3-7 funciona bien)
4. Descarga como `normal.jpg`

### Photoshop (Avanzado):
1. Abre `texture.jpg`
2. Ve a Filtro > 3D > Generate Normal Map
3. Ajusta la intensidad
4. Guarda como `normal.jpg`

### GIMP + Plugin (Gratuito):
1. Instala plugin "Insane Bump"
2. Abre `texture.jpg`
3. Filtros > Generic > Insane Bump
4. Exporta el canal Normal Map como `normal.jpg`

## ✅ Checklist de Textura

- [ ] Archivo `texture.jpg` en esta carpeta
- [ ] Dimensiones correctas (preferiblemente 2048×1024)
- [ ] Textura es seamless (los bordes izquierdo/derecho conectan)
- [ ] Formato optimizado (JPG con calidad 85-90%)
- [ ] [OPCIONAL] Archivo `normal.jpg` generado
- [ ] [OPCIONAL] Normal map con mismas dimensiones que texture.jpg

## 🎯 Ejemplos de Texturas que Funcionan Bien

- Madera con vetas verticales
- Ladrillos o piedra
- Patrones abstractos geométricos
- Texto o logos (considerando la curvatura)
- Gradientes horizontales
- Paisajes panorámicos

## ⚠️ Textura Temporal

Si aún no tienes tu textura, puedes usar una temporal:

### Opción 1: Generar con IA
Usa herramientas como:
- DALL-E 2
- Midjourney
- Stable Diffusion

Prompt sugerido:
```
seamless tileable texture, [tu tema], 2048x1024, cylindrical mapping, high quality, detailed
```

### Opción 2: Textura de Prueba
Crea un gradiente simple en cualquier editor de imágenes con texto "PLACEHOLDER" para probar el sistema antes de tener la textura final.

## 📏 Optimización

### Para Web (Balance calidad/tamaño):
- **Dimensiones**: 2048×1024
- **Formato**: JPG
- **Calidad**: 85-90%
- **Tamaño archivo**: ~200-500 KB

### Para Alta Calidad:
- **Dimensiones**: 4096×2048
- **Formato**: PNG
- **Tamaño archivo**: ~2-5 MB
- **Nota**: Puede ser lento en mobile

### Para Performance Mobile:
- **Dimensiones**: 1024×512
- **Formato**: JPG
- **Calidad**: 80%
- **Tamaño archivo**: ~100-200 KB

## 🔄 Reemplazo de Textura

Para reemplazar la textura:

1. Coloca tu nueva imagen como `texture.jpg` (sobrescribe la anterior)
2. Recarga la página (Ctrl+F5 para forzar recarga)
3. Si no se actualiza, limpia el caché del navegador

**Tip**: No es necesario reiniciar el servidor, solo recargar la página.

## 🎨 Ajustes en Código

Si tu textura se ve mal:

### Textura estirada verticalmente
```javascript
// En main.js, CONFIG.texture
repeat: { x: 1, y: 2 }  // Duplica verticalmente
```

### Textura comprimida horizontalmente
```javascript
repeat: { x: 2, y: 1 }  // Duplica horizontalmente
```

### Textura invertida
```javascript
// En main.js, después de cargar la textura
texture.wrapT = THREE.RepeatWrapping;
texture.repeat.y = -1;  // Invierte verticalmente
```

## 🆘 Ayuda

Si tienes problemas:

1. Verifica que el archivo se llama exactamente `texture.jpg` (minúsculas)
2. Verifica que está en la carpeta `assets/`
3. Abre la consola del navegador (F12) para ver errores
4. Prueba con una textura más pequeña primero (512×256)

---

**¿Listo?** Una vez que agregues `texture.jpg`, el cilindro se texturizará automáticamente.
