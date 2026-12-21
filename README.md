# Lecturas Para Todos

Aplicación web de biblioteca para explorar un catálogo de libros, consultar su disponibilidad y conocer los préstamos vigentes. Está construida con React y Vite, y no requiere iniciar sesión.

## Funcionalidades

- Explorar libros y filtrar el catálogo por género.
- Consultar datos bibliográficos: título, autor, ISBN y género.
- Ver copias totales, disponibles y prestadas, además de usuarios con préstamos vigentes.
- Abrir el detalle de un libro para revisar los préstamos, las fechas de préstamo y la devolución prevista.
- Acceder a estados de carga, error con opción de reintento, catálogo vacío, libro inexistente y página no encontrada.
- Usar la interfaz adaptable a pantallas móviles y navegar con controles accesibles.

## Tecnologías

- **Interfaz:** React, React Router y Tailwind CSS.
- **Datos:** Apollo Client y GraphQL para el detalle de libros; REST para géneros y catálogo.
- **Simulación de servicios:** MSW intercepta las solicitudes REST y GraphQL en desarrollo. Los datos de ejemplo incluyen libros, usuarios y préstamos; no se necesita un backend externo.
- **Pruebas:** Vitest, React Testing Library, MSW y Cypress.

## Requisitos

- Node.js y npm.

## Instalación y desarrollo

```bash
npm install
npm run dev
```

Vite mostrará la dirección local en la terminal. Durante el desarrollo, MSW simula las respuestas de los servicios.

## Rutas principales

| Ruta | Descripción |
| --- | --- |
| `/` | Portada y acceso al catálogo. |
| `/libros` | Catálogo de libros con filtro por género. |
| `/libros/:id` | Detalle del libro y sus préstamos vigentes. |

El catálogo está limitado a un máximo de 10 libros por género. La aplicación es de consulta: no incluye inicio de sesión ni operaciones para crear, editar o eliminar datos.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con MSW. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run lint` | Ejecuta ESLint. |
| `npm test` | Ejecuta las pruebas unitarias y de integración. |
| `npm run test:watch` | Ejecuta Vitest en modo de observación. |
| `npm run test:coverage` | Ejecuta las pruebas y genera el reporte de cobertura. |
| `npm run dev:e2e` | Inicia Vite en modo de pruebas E2E. |
| `npm run test:e2e` | Ejecuta Cypress en modo headless. |
| `npm run test:e2e:open` | Abre la interfaz interactiva de Cypress. |

### Ejecutar pruebas E2E

Inicia el servidor de pruebas en una terminal:

```bash
npm run dev:e2e
```

Este modo desactiva MSW para que Cypress pueda interceptar las solicitudes. Si el puerto `5173` ya está ocupado, detén el servidor que lo está usando antes de iniciar las pruebas; el servidor E2E no se cambiará silenciosamente a otro puerto.

En otra terminal, ejecuta Cypress:

```bash
npm run test:e2e
```

Para abrir Cypress en modo interactivo, usa `npm run test:e2e:open` en lugar de `npm run test:e2e`. En el modo E2E, Cypress intercepta las solicitudes con respuestas mock deterministas; el desarrollo normal continúa usando MSW.

## Estado de las pruebas

La suite documentada contiene **23 pruebas unitarias y de integración** y **7 recorridos E2E**. La cobertura unitaria reportada supera el umbral del 90 % en todas las métricas y los 9 criterios de aceptación E2E automatizables están cubiertos.

Consulta los resultados y el detalle de los escenarios en [docs/pruebas.md](./docs/pruebas.md).
