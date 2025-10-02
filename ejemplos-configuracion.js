/**
 * EJEMPLOS DE CONFIGURACIÓN
 * 
 * Este archivo contiene configuraciones predefinidas que puedes copiar y pegar
 * directamente en el objeto CONFIG de main.js para diferentes efectos.
 * 
 * NO ES NECESARIO incluir este archivo en el HTML, es solo para referencia.
 */

// ============================================================================
// CONFIGURACIÓN 1: ESTÁNDAR (BALANCEADA)
// ============================================================================

const CONFIG_ESTANDAR = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 64,
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 2,
        translateAmount: 4,
        smoothingFactor: 0.1,
        autoRotateSpeed: 0.001
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.4,
        ambientColor: 0xffffff,
        directionalIntensity: 1.2,
        directionalColor: 0xffffff,
        directionalPosition: { x: 5, y: 5, z: 5 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 0.3,
            radius: 0.4,
            threshold: 0.85
        }
    },
    performance: {
        maxPixelRatio: 2,
        antialias: true
    }
};

// ============================================================================
// CONFIGURACIÓN 2: ÉPICO CINEMATOGRÁFICO
// ============================================================================

const CONFIG_EPICO = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2.5,           // Cilindro más alto
        radialSegments: 96,     // Más suave
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 3,  // 1.5 vueltas
        translateAmount: 6,           // Más movimiento
        smoothingFactor: 0.08,        // Más suave
        autoRotateSpeed: 0.0005       // Auto-rotación lenta
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.2,        // Luz ambiente baja
        ambientColor: 0xffffff,
        directionalIntensity: 2.5,    // Luz direccional fuerte
        directionalColor: 0xffffff,
        directionalPosition: { x: 8, y: 6, z: 10 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 1.2,      // Bloom intenso
            radius: 0.8,
            threshold: 0.5      // Más área con bloom
        }
    },
    performance: {
        maxPixelRatio: 2,
        antialias: true
    }
};

// ============================================================================
// CONFIGURACIÓN 3: PERFORMANCE MÁXIMO (MOBILE)
// ============================================================================

const CONFIG_MOBILE = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 32,     // Menos segmentos
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 2,
        translateAmount: 3,
        smoothingFactor: 0.15,  // Más rápido para compensar
        autoRotateSpeed: 0.002
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: null,    // Sin normal map
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.6,  // Más luz ambiente
        ambientColor: 0xffffff,
        directionalIntensity: 0.8,  // Menos luz direccional
        directionalColor: 0xffffff,
        directionalPosition: { x: 5, y: 5, z: 5 }
    },
    postProcessing: {
        enabled: false          // Sin post-procesamiento
    },
    performance: {
        maxPixelRatio: 1,       // Sin retina
        antialias: false        // Sin antialiasing
    }
};

// ============================================================================
// CONFIGURACIÓN 4: ROTACIÓN RÁPIDA Y DRAMÁTICA
// ============================================================================

const CONFIG_RAPIDO = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 64,
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 6,  // 3 vueltas completas
        translateAmount: 8,           // Gran movimiento horizontal
        smoothingFactor: 0.2,         // Respuesta rápida
        autoRotateSpeed: 0.003        // Auto-rotación notable
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',
        repeat: { x: 2, y: 1 },      // Textura repetida
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.5,
        ambientColor: 0xffffff,
        directionalIntensity: 1.5,
        directionalColor: 0xffffff,
        directionalPosition: { x: 5, y: 5, z: 5 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 0.5,
            radius: 0.6,
            threshold: 0.75
        }
    },
    performance: {
        maxPixelRatio: 2,
        antialias: true
    }
};

// ============================================================================
// CONFIGURACIÓN 5: LOOK CÁLIDO (ATARDECER)
// ============================================================================

const CONFIG_CALIDO = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 64,
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 2,
        translateAmount: 4,
        smoothingFactor: 0.1,
        autoRotateSpeed: 0.001
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.6,
        ambientColor: 0xffd4a3,        // Tono cálido
        directionalIntensity: 1.8,
        directionalColor: 0xffaa66,    // Luz naranja
        directionalPosition: { x: -5, y: 3, z: 5 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 0.6,
            radius: 0.5,
            threshold: 0.7
        }
    },
    performance: {
        maxPixelRatio: 2,
        antialias: true
    }
};

// ============================================================================
// CONFIGURACIÓN 6: LOOK FRÍO (CYBERPUNK)
// ============================================================================

const CONFIG_FRIO = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 64,
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 2,
        translateAmount: 4,
        smoothingFactor: 0.1,
        autoRotateSpeed: 0.001
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.3,
        ambientColor: 0x6699ff,        // Tono azul frío
        directionalIntensity: 2.0,
        directionalColor: 0x00ffff,    // Luz cyan
        directionalPosition: { x: 5, y: 5, z: 5 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 1.5,      // Bloom intenso para look neón
            radius: 0.9,
            threshold: 0.4
        }
    },
    performance: {
        maxPixelRatio: 2,
        antialias: true
    }
};

// ============================================================================
// CONFIGURACIÓN 7: MINIMALISTA SUAVE
// ============================================================================

const CONFIG_MINIMALISTA = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 48,     // Menos segmentos para look más geométrico
        heightSegments: 1,
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 1.5,  // Rotación sutil
        translateAmount: 2,             // Movimiento mínimo
        smoothingFactor: 0.05,          // Muy suave
        autoRotateSpeed: 0.0003         // Casi imperceptible
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: null,
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.7,  // Mucha luz ambiente
        ambientColor: 0xffffff,
        directionalIntensity: 0.6,  // Poca luz direccional
        directionalColor: 0xffffff,
        directionalPosition: { x: 3, y: 4, z: 4 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 0.15,     // Bloom muy sutil
            radius: 0.3,
            threshold: 0.95
        }
    },
    performance: {
        maxPixelRatio: 2,
        antialias: true
    }
};

// ============================================================================
// CONFIGURACIÓN 8: ULTRA REALISTA (HIGH-END)
// ============================================================================

const CONFIG_ULTRA = {
    cylinder: {
        radiusTop: 1,
        radiusBottom: 1,
        height: 2,
        radialSegments: 128,    // Máxima suavidad
        heightSegments: 2,      // Más detalle vertical
        openEnded: false
    },
    animation: {
        rotationRange: Math.PI * 2,
        translateAmount: 5,
        smoothingFactor: 0.06,  // Muy suave
        autoRotateSpeed: 0.0008
    },
    texture: {
        path: 'assets/texture.jpg',
        normalMapPath: 'assets/normal.jpg',
        repeat: { x: 1, y: 1 },
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping
    },
    lighting: {
        ambientIntensity: 0.3,
        ambientColor: 0xffffff,
        directionalIntensity: 2.2,
        directionalColor: 0xffffff,
        directionalPosition: { x: 7, y: 8, z: 9 }
    },
    postProcessing: {
        enabled: true,
        bloom: {
            strength: 0.4,
            radius: 0.5,
            threshold: 0.8
        }
    },
    performance: {
        maxPixelRatio: 3,       // Máxima resolución
        antialias: true
    }
};

// ============================================================================
// CÓMO USAR ESTAS CONFIGURACIONES
// ============================================================================

/*
1. Copia la configuración que desees (ej: CONFIG_EPICO)
2. Abre main.js
3. Reemplaza el objeto CONFIG completo con la configuración copiada
4. O reemplaza solo las propiedades que quieras cambiar:

Ejemplo:
```javascript
// En main.js, dentro del objeto CONFIG
animation: {
    rotationRange: Math.PI * 3,  // De CONFIG_EPICO
    translateAmount: 6,
    smoothingFactor: 0.08,
    autoRotateSpeed: 0.0005
}
```

5. Recarga la página y disfruta del nuevo efecto!
*/

// ============================================================================
// TIPS PARA CREAR TU PROPIA CONFIGURACIÓN
// ============================================================================

/*
ROTACIÓN:
- Math.PI = 180° (media vuelta)
- Math.PI * 2 = 360° (una vuelta completa)
- Math.PI * 4 = 720° (dos vueltas completas)

SUAVIZADO (smoothingFactor):
- 0.01-0.05: Muy suave, lento (cinematográfico)
- 0.1: Balanceado (recomendado)
- 0.2-0.3: Rápido, responsivo

ILUMINACIÓN:
- ambientIntensity bajo (0.2) + directionalIntensity alto (2.0) = Dramático
- ambientIntensity alto (0.7) + directionalIntensity bajo (0.5) = Suave
- Colores cálidos: 0xffd4a3, 0xffaa66
- Colores fríos: 0x6699ff, 0x00ffff

BLOOM:
- strength: 0.1-0.5 (sutil), 0.5-1.5 (medio), 1.5-3.0 (intenso)
- threshold: 0.95 (casi nada), 0.8 (normal), 0.5 (mucho)

PERFORMANCE:
- radialSegments: 32 (rápido), 64 (balanceado), 128 (ultra)
- maxPixelRatio: 1 (rápido), 2 (balanceado), 3 (ultra)
- postProcessing.enabled: false (rápido), true (bonito)
*/
