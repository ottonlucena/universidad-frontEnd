# Buenas Prácticas Aplicadas - ProREP

**Alumno:** OTTON LUCENA  
**Proyecto:** Buscador de Gestores ProREP

---

## 1. Nombres Descriptivos y Convenciones

✅ **Aplicado en todo el código**

- **Funciones:** Uso de verbos claros

  - `fetchGestores()` - Obtiene gestores
  - `mostrarError()` - Muestra mensajes de error
  - `RenderListado()` - Renderiza lista de empresas

- **Variables:** Nombres que explican su propósito

  - `estadoActivo` en lugar de `ea`
  - `nombreEmpresa` en lugar de `ne`
  - `contenedorValido` en lugar de `cv`

- **Componentes:** PascalCase descriptivo
  - `CardEmpresa` - Tarjeta de empresa
  - `BadgeTipo` - Distintivo de tipo

---

## 2. Código Comentado

✅ **Documentación completa con JSDoc**

```javascript
/**
 * Maneja errores de carga y los muestra al usuario
 * @param {HTMLElement} container - Contenedor donde mostrar el error
 * @param {Error} error - Objeto de error
 */
function mostrarError(container, error) { ... }
```

- Comentarios en secciones CSS
- Explicaciones en lógica compleja
- Headers de organización en archivos

---

## 3. Uso Correcto de const/let

✅ **const por defecto, let solo cuando es necesario**

```javascript
// ✅ BIEN - No se reasigna
const container = document.getElementById("listado");
const badge = BadgeTipo(empresa.empresa_tipo);

// ✅ BIEN - Se modifica (en api.mocks.js)
let gestores = [...];

// ❌ MAL - Nunca usamos var
```

---

## 4. Evitar Duplicación (DRY)

✅ **Componentes y funciones reutilizables**

- `BadgeTipo` se usa en múltiples lugares
- `mostrarError` centraliza manejo de errores
- Variables CSS para colores reutilizables
- Configuraciones en objetos en lugar de código repetido

---

## 5. Separación de Responsabilidades

✅ **Arquitectura en capas**

```
📁 Estructura del proyecto
├── api.js          → Solo datos (fetch)
├── components/     → Solo UI (componentes)
├── main.js         → Orquestación
└── styles.css      → Solo presentación
```

Cada archivo tiene UNA responsabilidad clara.

---

## 6. Manejo Centralizado de Errores

✅ **Try-catch y validaciones**

```javascript
try {
  const gestores = await fetchGestores();
  // Validaciones sin if/else
  const datosValidos = Array.isArray(gestores) && gestores.length > 0;
} catch (error) {
  mostrarError(container, error);
}
```

- Estados de carga visibles
- Mensajes claros para el usuario
- Console.error para debugging

---

## 7. Accesibilidad (ARIA y Semántica)

✅ **HTML semántico y atributos ARIA**

```html
<!-- Elementos semánticos -->
<header>
  ,
  <main>
    ,
    <article>
      ,
      <footer>
        ,
        <section>
          <!-- Atributos ARIA -->
          <div role="alert" aria-live="polite">
            <span aria-label="Tipo de empresa: Reciclador">
              <i aria-hidden="true"></i
            ></span>
          </div>
        </section>
      </footer>
    </article>
  </main>
</header>
```

- Navegación con teclado
- Lectores de pantalla
- Contraste de colores adecuado

---

## 8. Estructura Modular

✅ **Archivos organizados lógicamente**

```
proyecto/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── main.js
    ├── api.js
    ├── api.mocks.js
    └── components/
        ├── BadgeTipo.js
        ├── CardEmpresa.js
        └── RenderListado.js
```

---

## 9. Sin if/else - Lógica Avanzada

✅ **Operadores lógicos y objetos de configuración**

```javascript
// ❌ ANTES (con if/else)
if (empresa.activo) {
  footer.textContent = "Activo";
} else {
  footer.textContent = "Inactivo";
}

// ✅ DESPUÉS (sin if/else)
const estadoConfig = {
  true: { texto: "Activo", clase: "estado activo" },
  false: { texto: "Inactivo", clase: "estado inactivo" },
};
const config = estadoConfig[estadoActivo];
```

Otras técnicas aplicadas:

- Optional chaining: `empresa?.nombre`
- Nullish coalescing: `nombre ?? "Sin nombre"`
- Operadores lógicos: `datosValidos && renderizar()`

---

## 10. Validación de Datos

✅ **Defensivo contra errores**

```javascript
// Validación con valores por defecto
const nombreEmpresa = empresa?.nombre ?? "Sin nombre";
const estadoActivo = empresa?.activo ?? false;

// Verificación de arrays
const esArray = Array.isArray(gestores);
const tieneElementos = gestores?.length > 0;
```

---

## 11. Diseño Responsive

✅ **Mobile First con breakpoints**

```css
/* Mobile por defecto */
.grid {
  grid-template-columns: 1fr;
}

/* Tablet */
@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }
}
```

- Tipografía fluida con `clamp()`
- Grid adaptable
- Imágenes responsivas

---

## 12. Performance

✅ **Optimizaciones implementadas**

- Módulos ES6 para code splitting
- Manipulación eficiente del DOM
- CSS sin selectores complejos
- Event listeners optimizados
- Lazy loading de datos con estados

---

## 13. Mantenibilidad

✅ **Código fácil de mantener**

- Componentes pequeños y enfocados
- Una responsabilidad por función
- Fácil de extender con nuevos tipos
- Configuración separada de lógica

---

## 14. Estándares Web

✅ **HTML5 y CSS3 modernos**

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Descriptivo</title>
  </head>
</html>
```

- Semántica correcta
- Meta tags apropiados
- Atributos requeridos

---

## 15. Preferencias del Usuario

✅ **Media queries de accesibilidad**

```css
/* Reducir animaciones si el usuario lo prefiere */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
  }
}

/* Alto contraste */
@media (prefers-contrast: high) {
  .card {
    border-width: 2px;
  }
}
```

---

## Conclusión

Este proyecto implementa más de 15 buenas prácticas de desarrollo frontend profesional:

✅ Código limpio y legible  
✅ Accesibilidad universal  
✅ Performance optimizado  
✅ Diseño responsive  
✅ Mantenible y escalable  
✅ Sin if/else (lógica avanzada)  
✅ Manejo robusto de errores

**Resultado:** Una aplicación moderna, profesional y lista para producción.
