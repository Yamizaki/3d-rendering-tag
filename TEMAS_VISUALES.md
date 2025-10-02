# 🎨 Temas Visuales Preconfigurados

Configuraciones rápidas para cambiar el look de tu escena.

---

## 🌟 TEMA ACTUAL: FRESCO Y LUMINOSO (Aplicado)

**Características**: Fondo claro, mucha iluminación, look limpio

**Colores**:
- Fondo: Azul muy suave (#e8f4f8)
- Texto: Gris oscuro (#2c3e50)
- Iluminación: Blanca brillante con tono azul claro

**Configuración ya aplicada en `main.js`**:
```javascript
lighting: {
    ambientIntensity: 0.8,
    ambientColor: 0xf0f8ff,
    directionalIntensity: 2.0,
    directionalColor: 0xffffff
}
```

---

## 🌙 TEMA 1: OSCURO Y DRAMÁTICO (Original)

**Características**: Fondo negro, iluminación contrastada, look cinematográfico

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.4,
    ambientColor: 0xffffff,
    directionalIntensity: 1.2,
    directionalColor: 0xffffff,
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.3,
        radius: 0.4,
        threshold: 0.85
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0x0a0a0a);  // Negro
```

### En styles.css:
```css
body {
    background: #0a0a0a;
    color: #ffffff;
}
```

---

## ☀️ TEMA 2: BRILLANTE Y SOLEADO

**Características**: Muy luminoso, tonos cálidos, energético

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 1.0,          // Máxima luz ambiente
    ambientColor: 0xfffaf0,         // Blanco cálido (floral white)
    directionalIntensity: 2.5,
    directionalColor: 0xfff8dc,     // Cornsilk (amarillo muy suave)
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.4,
        radius: 0.5,
        threshold: 0.8
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0xfff8e7);  // Amarillo muy claro
```

---

## 🌊 TEMA 3: OCÉANO PROFUNDO

**Características**: Tonos azules, ambiente acuático, misterioso

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.5,
    ambientColor: 0x4682b4,         // Steel blue
    directionalIntensity: 1.5,
    directionalColor: 0x87ceeb,     // Sky blue
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.5,
        radius: 0.6,
        threshold: 0.7
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0x1a2b3c);  // Azul oscuro
```

---

## 🌸 TEMA 4: PASTEL SUAVE

**Características**: Colores suaves, romántico, delicado

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.9,
    ambientColor: 0xfff0f5,         // Lavender blush
    directionalIntensity: 1.8,
    directionalColor: 0xffe4e1,     // Misty rose
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.2,
        radius: 0.3,
        threshold: 0.9
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0xfff5f8);  // Rosa muy claro
```

---

## 🔥 TEMA 5: ATARDECER CÁLIDO

**Características**: Naranjas y rojos, atmosférico, cálido

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.6,
    ambientColor: 0xffd4a3,         // Peach
    directionalIntensity: 2.2,
    directionalColor: 0xffaa66,     // Naranja suave
    directionalPosition: { x: -5, y: 3, z: 5 }  // Desde la izquierda
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.6,
        radius: 0.5,
        threshold: 0.7
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0xffb366);  // Naranja cálido
```

---

## 🎭 TEMA 6: NEÓN CYBERPUNK

**Características**: Colores vibrantes, futurista, neón

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.3,
    ambientColor: 0x6699ff,         // Azul neón
    directionalIntensity: 2.0,
    directionalColor: 0x00ffff,     // Cyan brillante
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 1.5,      // Bloom intenso
        radius: 0.9,
        threshold: 0.4
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0x1a0033);  // Púrpura muy oscuro
```

---

## 🌿 TEMA 7: NATURALEZA VERDE

**Características**: Verdes naturales, orgánico, fresco

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.7,
    ambientColor: 0xe8f5e9,         // Verde muy claro
    directionalIntensity: 1.8,
    directionalColor: 0xf1f8e9,     // Amarillo-verde suave
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: true,
    bloom: {
        strength: 0.25,
        radius: 0.4,
        threshold: 0.85
    }
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0xc8e6c9);  // Verde menta
```

---

## 🌫️ TEMA 8: MINIMALISTA GRIS

**Características**: Escala de grises, moderno, elegante

### En main.js:
```javascript
// Iluminación
lighting: {
    ambientIntensity: 0.8,
    ambientColor: 0xf5f5f5,         // White smoke
    directionalIntensity: 1.5,
    directionalColor: 0xffffff,
    directionalPosition: { x: 5, y: 5, z: 5 }
},

// Post-procesamiento
postProcessing: {
    enabled: false      // Sin bloom para look limpio
}
```

### En initScene():
```javascript
scene.background = new THREE.Color(0xeeeeee);  // Gris muy claro
```

---

## 🎨 CÓMO APLICAR UN TEMA

### Método 1: Editar directamente (Permanente)

1. Abre `main.js`
2. Busca el objeto `CONFIG`
3. Reemplaza la sección `lighting` con la del tema
4. Busca la función `initScene()`
5. Cambia `scene.background = new THREE.Color(...)`
6. Guarda y recarga (F5)

### Método 2: Panel Debug (Temporal)

1. Click en botón ⚙️
2. Los sliders afectan algunos valores
3. Abre consola (F12) y escribe:
   ```javascript
   PARALLAX_DEBUG.scene.background.setHex(0xe8f4f8);
   ```

### Método 3: Consola (Prueba rápida)

```javascript
// Cambiar fondo
PARALLAX_DEBUG.scene.background.setHex(0xffe4e1);

// Cambiar luz ambiente
PARALLAX_DEBUG.scene.children[0].intensity = 1.0;
PARALLAX_DEBUG.scene.children[0].color.setHex(0xffffff);

// Cambiar luz direccional
PARALLAX_DEBUG.scene.children[1].intensity = 2.0;
PARALLAX_DEBUG.scene.children[1].color.setHex(0xffaa66);
```

---

## 🎯 PERSONALIZAR TU PROPIO TEMA

### 1. Elige un color base
Usa un selector de color: https://www.color-hex.com/

### 2. Convierte a formato Three.js
```
#e8f4f8  →  0xe8f4f8  (Quita # y agrega 0x)
```

### 3. Ajusta intensidades
- `ambientIntensity`: 0.5-1.0 para escenas claras, 0.2-0.5 para oscuras
- `directionalIntensity`: 1.5-2.5 para resaltar el cilindro

### 4. Experimenta con bloom
- `strength`: 0.1 (sutil) a 2.0 (intenso)
- `threshold`: 0.9 (poco) a 0.5 (mucho)

---

## 🔄 Volver al Original

Si quieres volver al tema oscuro original, usa **TEMA 1** arriba.

---

## 💡 Tips de Colores

### Colores Hex Útiles:

| Color | Hex | Uso |
|-------|-----|-----|
| Blanco puro | `0xffffff` | Luz limpia |
| Negro puro | `0x000000` | Fondo oscuro |
| Azul cielo | `0x87ceeb` | Fresco, aireado |
| Naranja | `0xffa500` | Cálido, enérgico |
| Verde menta | `0x98ff98` | Natural, relajante |
| Púrpura | `0x9370db` | Místico, elegante |
| Rosa | `0xffb6c1` | Suave, delicado |
| Cyan | `0x00ffff` | Futurista, neón |

### Herramientas:
- **Adobe Color**: https://color.adobe.com/
- **Coolors**: https://coolors.co/
- **Material Palette**: https://www.materialpalette.com/

---

**¿Aplicaste un tema? Recarga la página (F5) para ver los cambios.** 🎨
