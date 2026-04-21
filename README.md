# GuitarLA — Store Front React

Una plataforma diseñada con **React 18** y **Vite**. 

---

## Inicio Rápido

Para levantar el proyecto localmente:

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Lanzar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
    Accede a: `http://localhost:5173`

>  **Nota:** Asegúrate de tener el backend corriendo en `http://localhost:4000` para la carga de productos.

---

## Funcionalidades del Proyecto

- **Catálogo Dinámico:** Renderizado de productos desde una API externa mediante `fetch`.
- **Carrito de Compras Completo:**
  - Agregar productos (verificando duplicados con `.findIndex`).
  - Incrementar y decrementar cantidades.
  - Eliminar productos específicos o vaciar el carrito.
- **Persistencia de Datos:** Integración con **LocalStorage** para mantener la compra tras recargar la página.
- **Cálculos en Tiempo Real:** Totalización automática de la compra usando el método `.reduce`.
- **Diseño Responsivo:** Interfaz adaptada a todos los dispositivos con Bootstrap 5.

---


##  Conceptos Clave de React Implementados

###  Hooks Principales

- **`useState`:** Gestiona el estado de los productos y el carrito. Provoca el re-renderizado automático cuando la información cambia.
- **`useEffect`:** Utilizado para efectos secundarios como el consumo de la API al montar el componente y la sincronización del carrito con el storage del navegador.

###  Flujo de Datos

**Props & Destructuring:** Comunicación eficiente de padre a hijo. Usamos destructuración para mantener el código limpio:

```javascript
export default function Card({ guitar, cart, setCart }) { ... }
```

**Inmutabilidad:** Nunca modificamos el estado directamente. Utilizamos el Spread Operator (`...`) para crear copias seguras:

```javascript
const nuevoCarrito = [...cart, nuevoItem];
```

###  Lógica de JavaScript Moderno

**Métodos de Arreglos:**
- `.map()`: Para renderizar dinámicamente la lista de guitarras.
- `.filter()`: Para la eliminación de ítems del carrito.
- `.reduce()`: Para calcular el total a pagar.

**Operador Ternario:** Implementado para el renderizado condicional del carrito (mostrar si está vacío o tiene ítems).

**Template Literals:** Construcción de rutas dinámicas para imágenes: `` `/img/${image}.jpg` ``.

---

##  Detalles Técnicos y Buenas Prácticas

### Manejo de Eventos (`onClick`)

Para evitar ejecuciones inmediatas durante el renderizado, pasamos argumentos mediante funciones flecha:

```javascript
<button onClick={() => handleClick(guitar)}>Agregar</button>
```

### Persistencia con LocalStorage

Los datos se transforman mediante `JSON.stringify()` para su almacenamiento y se recuperan con `JSON.parse()` al inicializar el estado, garantizando que el usuario no pierda su selección.

### Virtual DOM & Fragments

Utilizamos Fragments (`<> </>`) para mantener un DOM limpio y aprovechamos el Virtual DOM de React para que las actualizaciones en el carrito sean instantáneas y eficientes.

---

##  Stack Tecnológico

| Core | Herramientas | Estilos |
|------|-------------|---------|
| React 18 | Vite | Bootstrap 5 |
| JavaScript ES6+ | NPM | CSS3 |

---
"# GATEKEEPER-SYSTEM-Front" 
