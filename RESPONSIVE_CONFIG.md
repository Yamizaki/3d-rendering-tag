# 📱 Configuración Responsive

El proyecto ahora ajusta automáticamente el desplazamiento del cilindro según el tamaño de pantalla.

---

## 🎯 Desplazamiento Automático por Dispositivo

### 📱 Mobile (< 768px)
- **Desplazamiento**: 50% del valor base
- **Ejemplo**: Si `translateAmount = 4`, en mobile será `2`
- **Razón**: Pantallas pequeñas, evita que el cilindro salga del viewport

### 📟 Tablet (768px - 1024px)
- **Desplazamiento**: 75% del valor base
- **Ejemplo**: Si `translateAmount = 4`, en tablet será `3`
- **Razón**: Balance entre mobile y desktop

### 💻 Desktop (> 1024px)
- **Desplazamiento**: 100% del valor base
- **Ejemplo**: Si `translateAmount = 4`, en desktop será `4`
- **Razón**: Pantallas grandes pueden mostrar el rango completo

---

## ⚙️ Configuración Actual

En `main.js`, línea 44:

```javascript
translateAmount: 4,  // Valor base para desktop
```

### Valores Efectivos:
- **Mobile**: `4 × 0.5 = 2` unidades
- **Tablet**: `4 × 0.75 = 3` unidades
- **Desktop**: `4 × 1.0 = 4` unidades

---

## 🔧 Personalizar Breakpoints

Si quieres cambiar los breakpoints, edita en `main.js`, función `updateScrollAnimation()` (línea ~372):

```javascript
// Cambiar breakpoints
const isMobile = window.innerWidth < 768;   // Cambiar 768
const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;  // Cambiar 1024
```

### Breakpoints Comunes:

| Dispositivo | Breakpoint Recomendado |
|-------------|------------------------|
| Mobile pequeño | < 480px |
| Mobile | < 768px |
| Tablet | 768px - 1024px |
| Desktop | > 1024px |
| Desktop grande | > 1440px |

---

## 🎨 Ajustar Porcentajes

En `main.js`, función `updateScrollAnimation()` (línea ~376):

```javascript
if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.5;  // Cambiar 0.5
} else if (isTablet) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.75; // Cambiar 0.75
} else {
    responsiveTranslate = CONFIG.animation.translateAmount;
}
```

### Ejemplos de Ajustes:

#### Más Movimiento en Mobile
```javascript
if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.7;  // 70%
```

#### Menos Movimiento en Mobile
```javascript
if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.3;  // 30%
```

#### Desplazamiento Uniforme (sin responsive)
```javascript
// Comentar toda la lógica responsive y usar:
let responsiveTranslate = CONFIG.animation.translateAmount;
```

---

## 📊 Comparativa Visual

### translateAmount = 4

| Pantalla | Ancho | Desplazamiento | Rango Completo |
|----------|-------|----------------|----------------|
| Mobile | 375px | 2 unidades | -2 a +2 |
| Tablet | 768px | 3 unidades | -3 a +3 |
| Desktop | 1920px | 4 unidades | -4 a +4 |

### translateAmount = 6 (más movimiento)

| Pantalla | Ancho | Desplazamiento | Rango Completo |
|----------|-------|----------------|----------------|
| Mobile | 375px | 3 unidades | -3 a +3 |
| Tablet | 768px | 4.5 unidades | -4.5 a +4.5 |
| Desktop | 1920px | 6 unidades | -6 a +6 |

---

## 🧪 Probar en Diferentes Tamaños

### Método 1: Redimensionar Ventana
1. Abre el proyecto
2. Abre DevTools (F12)
3. Click en icono de dispositivo móvil (Ctrl + Shift + M)
4. Selecciona diferentes dispositivos

### Método 2: DevTools Responsive Mode
1. F12 → Toggle device toolbar
2. Selecciona:
   - iPhone SE (375px) - Mobile
   - iPad (768px) - Tablet
   - Desktop (1920px) - Desktop
3. Haz scroll y observa el desplazamiento

### Método 3: Probar en Móvil Real
1. Busca tu IP: `ipconfig` (Windows) o `ifconfig` (Mac/Linux)
2. En tu móvil, abre: `http://TU-IP:8000`
3. Observa el desplazamiento reducido

---

## 🎯 Casos de Uso

### 1. Desplazamiento Muy Reducido en Mobile
**Situación**: El cilindro aún sale mucho de la vista en mobile

**Solución**:
```javascript
if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.3;  // Solo 30%
}
```

### 2. Más Movimiento en Todos los Dispositivos
**Situación**: Quieres más dramatismo visual

**Solución**:
```javascript
translateAmount: 6,  // Aumentar valor base
```

### 3. Sin Desplazamiento en Mobile (Solo Rotación)
**Situación**: Solo quieres que rote, sin moverse

**Solución**:
```javascript
if (isMobile) {
    responsiveTranslate = 0;  // Sin desplazamiento
}
```

### 4. Breakpoint Personalizado para Pantallas Pequeñas
**Situación**: Tienes muchos usuarios con móviles pequeños (<480px)

**Solución**:
```javascript
const isMobileSmall = window.innerWidth < 480;
const isMobile = window.innerWidth >= 480 && window.innerWidth < 768;
const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

if (isMobileSmall) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.25;  // 25%
} else if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.5;   // 50%
} else if (isTablet) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.75;  // 75%
} else {
    responsiveTranslate = CONFIG.animation.translateAmount;         // 100%
}
```

---

## 📐 Fórmula del Desplazamiento

```javascript
// El cilindro se mueve desde:
// Inicio (scroll 0%):   X = +responsiveTranslate
// Medio (scroll 50%):   X = 0
// Final (scroll 100%):  X = -responsiveTranslate

// Fórmula:
targetPositionX = responsiveTranslate - (easedProgress * responsiveTranslate * 2);
```

---

## 🔍 Debug en Consola

Verifica el valor responsive actual:

```javascript
// Abre consola (F12) y escribe:

// Ver ancho actual
console.log('Ancho:', window.innerWidth);

// Ver desplazamiento actual
console.log('Translate:', PARALLAX_DEBUG.getCurrentPosition());

// Simular diferentes anchos (solo visual, no real)
// Tendrás que redimensionar la ventana realmente
```

---

## 🎛️ Configuración Recomendada por Proyecto

### Proyecto Minimalista
```javascript
translateAmount: 2,  // Poco movimiento

if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.5;  // 1
}
```

### Proyecto Dramático
```javascript
translateAmount: 8,  // Mucho movimiento

if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.4;  // 3.2
}
```

### Proyecto E-commerce (sutil)
```javascript
translateAmount: 3,

if (isMobile) {
    responsiveTranslate = CONFIG.animation.translateAmount * 0.6;  // 1.8
}
```

---

## ✅ Ventajas del Sistema Responsive

1. ✅ **Automático**: No necesitas código extra
2. ✅ **Fluido**: Se ajusta al redimensionar la ventana
3. ✅ **Optimizado**: Mobile usa menos recursos
4. ✅ **Personalizable**: Fácil cambiar porcentajes
5. ✅ **Sin saltos**: Transición suave entre breakpoints

---

## 🚀 Próximos Pasos

1. **Guarda** los cambios (Ctrl + S)
2. **Recarga** la página (F5)
3. **Prueba** redimensionando la ventana
4. **Ajusta** los porcentajes si es necesario
5. **Prueba** en dispositivo móvil real

---

**El desplazamiento ahora se adapta automáticamente a cualquier pantalla.** 📱💻
