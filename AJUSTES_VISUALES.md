# 🎨 Ajustes Visuales Rápidos

Guía para ajustar la apariencia del cilindro sin complicaciones.

---

## 💡 Problema: Textura muy blanca / Colores lavados

### ✅ Solución Aplicada

**Iluminación reducida** para mostrar colores reales:

```javascript
lighting: {
    ambientIntensity: 0.5,    // Era 0.8 (muy alto)
    ambientColor: 0xffffff,    // Blanco neutro sin tinte
    directionalIntensity: 1.0, // Era 2.0 (muy alto)
    directionalColor: 0xffffff
}
```

### Escala de Iluminación

| ambientIntensity | Efecto |
|------------------|--------|
| 0.2 - 0.3 | Oscuro, colores saturados |
| **0.4 - 0.6** | **Balanceado** ⭐ |
| 0.7 - 0.9 | Claro, colores lavados |
| 1.0+ | Muy brillante, casi blanco |

| directionalIntensity | Efecto |
|---------------------|--------|
| 0.5 - 0.8 | Sutil, suave |
| **0.9 - 1.2** | **Balanceado** ⭐ |
| 1.5 - 2.0 | Fuerte, blanquea |
| 2.5+ | Muy fuerte, quema colores |

---

## 📏 Problema: Cilindro muy pegado al borde

### ✅ Solución Aplicada

**Margen del 5%** en el desplazamiento:

```javascript
const marginFactor = 0.95; // 95% del rango (5% de margen)
const adjustedTranslate = responsiveTranslate * marginFactor;
```

### Antes vs Ahora

**Antes** (sin margen):
```
Inicio:  +4 unidades (derecha)
Final:   -4 unidades (izquierda, pegado al borde)
```

**Ahora** (con 5% margen):
```
Inicio:  +3.8 unidades (derecha)
Final:   -3.8 unidades (izquierda con margen)
```

### Ajustar Margen

En `main.js`, línea ~389:

```javascript
// Margen del 5% (actual)
const marginFactor = 0.95;

// Margen del 10%
const marginFactor = 0.90;

// Margen del 15%
const marginFactor = 0.85;

// Sin margen (original)
const marginFactor = 1.0;
```

---

## 🎨 Configuraciones Recomendadas por Estilo

### 1. Natural y Realista ⭐ (APLICADO)
```javascript
lighting: {
    ambientIntensity: 0.5,
    ambientColor: 0xffffff,
    directionalIntensity: 1.0,
    directionalColor: 0xffffff
}
```
**Uso**: Ver colores reales de la textura

---

### 2. Dramático y Oscuro
```javascript
lighting: {
    ambientIntensity: 0.3,
    ambientColor: 0xffffff,
    directionalIntensity: 0.8,
    directionalColor: 0xffffff
}
```
**Uso**: Ambiente nocturno, misterioso

---

### 3. Brillante y Enérgico
```javascript
lighting: {
    ambientIntensity: 0.7,
    ambientColor: 0xffffff,
    directionalIntensity: 1.5,
    directionalColor: 0xffffff
}
```
**Uso**: Productos frescos, tecnología

---

### 4. Cálido y Acogedor
```javascript
lighting: {
    ambientIntensity: 0.5,
    ambientColor: 0xfff5e6,      // Tono cálido
    directionalIntensity: 1.2,
    directionalColor: 0xffddaa    // Amarillo suave
}
```
**Uso**: Productos artesanales, cafeterías

---

### 5. Frío y Tecnológico
```javascript
lighting: {
    ambientIntensity: 0.6,
    ambientColor: 0xe6f2ff,       // Tono azul frío
    directionalIntensity: 1.3,
    directionalColor: 0xccddff    // Azul muy suave
}
```
**Uso**: Tech, apps, software

---

## 🔧 Ajustes Rápidos Comunes

### Textura muy oscura
```javascript
ambientIntensity: 0.7,        // Aumentar
directionalIntensity: 1.3,    // Aumentar
```

### Textura muy clara
```javascript
ambientIntensity: 0.3,        // Reducir
directionalIntensity: 0.8,    // Reducir
```

### Colores apagados
```javascript
ambientColor: 0xffffff,       // Blanco neutro
directionalColor: 0xffffff,   // Sin tinte
```

### Colores cálidos
```javascript
ambientColor: 0xfff5e6,
directionalColor: 0xffe4c4,
```

### Colores fríos
```javascript
ambientColor: 0xe6f2ff,
directionalColor: 0xb3d9ff,
```

---

## 📐 Ajustar Metalness y Roughness

En `main.js`, línea ~181 (dentro de `createCylinder`):

```javascript
const material = new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.3,  // 0 = mate, 1 = espejo
    roughness: 0.7,  // 0 = brillante, 1 = áspero
    side: THREE.DoubleSide
});
```

### Efectos del Material

| Tipo | metalness | roughness | Efecto |
|------|-----------|-----------|--------|
| **Mate** | 0.0 | 0.9 | Papel, tela |
| **Plástico** | 0.2 | 0.6 | Juguetes, envases |
| **Satinado** | 0.3 | 0.5 | Cerámica brillante |
| **Metal opaco** | 0.7 | 0.7 | Hierro, piedra pulida |
| **Metal pulido** | 0.9 | 0.2 | Acero inoxidable |
| **Espejo** | 1.0 | 0.0 | Cromado |

### Ejemplos

#### Textura mate (papel, cartón)
```javascript
metalness: 0.0,
roughness: 1.0,
```

#### Textura brillante (vidrio, cerámica)
```javascript
metalness: 0.1,
roughness: 0.2,
```

#### Textura metálica (lata, aluminio)
```javascript
metalness: 0.8,
roughness: 0.4,
```

---

## 🎯 Checklist de Ajustes Visuales

Cuando la textura no se ve bien:

- [ ] **¿Muy blanca?** → Reducir `ambientIntensity` y `directionalIntensity`
- [ ] **¿Muy oscura?** → Aumentar `ambientIntensity` y `directionalIntensity`
- [ ] **¿Colores raros?** → Usar `ambientColor: 0xffffff` (blanco neutro)
- [ ] **¿Muy brillante?** → Aumentar `roughness` (0.7-0.9)
- [ ] **¿Muy opaco?** → Reducir `roughness` (0.2-0.4)
- [ ] **¿Muy metálico?** → Reducir `metalness` (0.0-0.2)
- [ ] **¿Poco contraste?** → Aumentar `directionalIntensity`

---

## 🔍 Debug en Consola

Prueba valores rápidamente sin editar archivos:

```javascript
// Abre consola (F12)

// Cambiar intensidad de luz ambiente
PARALLAX_DEBUG.scene.children[0].intensity = 0.5;

// Cambiar intensidad de luz direccional
PARALLAX_DEBUG.scene.children[1].intensity = 1.0;

// Cambiar color de luz ambiente
PARALLAX_DEBUG.scene.children[0].color.setHex(0xffffff);

// Cambiar metalness
PARALLAX_DEBUG.cylinder.material.metalness = 0.2;

// Cambiar roughness
PARALLAX_DEBUG.cylinder.material.roughness = 0.8;

// Actualizar material
PARALLAX_DEBUG.cylinder.material.needsUpdate = true;
```

---

## 📊 Valores Actuales Aplicados

### Iluminación
```javascript
ambientIntensity: 0.5      // Balanceada
directionalIntensity: 1.0  // Moderada
ambientColor: 0xffffff     // Blanco neutro
```

### Material
```javascript
metalness: 0.3    // Ligeramente metálico
roughness: 0.7    // Moderadamente áspero
```

### Margen
```javascript
marginFactor: 0.95  // 5% de margen en bordes
```

---

## 🎨 Comparativa de Looks

### Antes (Muy blanco)
- `ambientIntensity: 0.8`
- `directionalIntensity: 2.0`
- `ambientColor: 0xf0f8ff` (tinte azul)
- **Resultado**: Colores lavados, muy brillante

### Ahora (Balanceado) ⭐
- `ambientIntensity: 0.5`
- `directionalIntensity: 1.0`
- `ambientColor: 0xffffff` (neutro)
- **Resultado**: Colores reales, bien iluminado

---

## 🚀 Aplicar Cambios

1. **Edita** valores en `main.js`
2. **Guarda** (Ctrl + S)
3. **Recarga** (F5)
4. **Ajusta** si es necesario

---

**Los colores de tu textura ahora se ven correctamente, y el cilindro tiene margen del 5% en los bordes.** 🎨
