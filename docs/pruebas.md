# Pruebas automatizadas

**Fecha de ejecución:** 20 de diciembre de 2026  
**Herramientas:** Vitest 5.1.2, React Testing Library 16.3.3, MSW 3.0.12, Cypress 16.6.0, Vite 8.4.4 y Node.js 24.2.0.

## Pruebas unitarias e integración

`npm test` ejecuta **24 pruebas en 5 archivos**. La suite combina pruebas de los adaptadores con pruebas de interfaz que usan los handlers MSW.

| Archivo | Cobertura funcional |
| --- | --- |
| `src/__tests__/App.test.jsx` | Portada, navegación, ruta dinámica y URL desconocida. |
| `src/__tests__/Catalogo.test.jsx` | Carga REST, contenido de las tarjetas, filtro, lista vacía, error y reintento. |
| `src/__tests__/DetalleLibro.test.jsx` | Detalle GraphQL, usuarios y fechas, libro inexistente/sin préstamos, error, reintento y retorno al catálogo. |
| `src/__tests__/mocks.test.js` | Contratos de los handlers: géneros, límite de 10, copias, usuarios, fechas, errores y datos inexistentes. |
| `src/__tests__/obtenerCatalogo.test.js` | Errores HTTP/red, cancelación, JSON inválido y respuesta con forma incorrecta. |

El reporte `npm run test:coverage` mide archivos de producción de `App`, componentes, páginas, controlador y GraphQL. Excluye tests, mocks y código de inicialización.

| Métrica | Resultado | Umbral | Estado |
| --- | ---: | ---: | --- |
| Statements | 97,56 % (80/82) | 90 % | Cumple |
| Branches | 96,42 % (54/56) | 90 % | Cumple |
| Functions | 100 % (30/30) | 90 % | Cumple |
| Lines | 97,50 % (78/80) | 90 % | Cumple |

## Pruebas E2E

La suite Cypress contiene **7 recorridos**, ejecutados contra Vite en modo `e2e`. Cypress intercepta REST y GraphQL con datos derivados de los mocks del proyecto; no depende de servicios externos.

| Caso | Recorrido |
| --- | --- |
| E2E-01 | Entrada sin login, catálogo y datos requeridos de las tarjetas. |
| E2E-02 | Filtro por género y límite de 10 libros. |
| E2E-03 | Ficha GraphQL, usuarios, fechas y retorno al catálogo. |
| E2E-04 | Respuesta de catálogo vacía. |
| E2E-05 | Error REST y reintento exitoso. |
| E2E-06 | Identificador de libro inexistente. |
| E2E-07 | Error GraphQL y reintento exitoso. |

**Resultado Cypress:** 7 aprobadas, 0 fallidas, 0 omitidas.

La cobertura E2E se calcula sobre los **9 criterios de aceptación automatizables** de la aplicación: acceso sin login (E2E-01), información de libros/prestatarios (E2E-01), filtro y límite (E2E-02), detalle y fechas (E2E-03), retorno al catálogo (E2E-03), colección vacía (E2E-04), error REST y reintento (E2E-05), libro inexistente (E2E-06), y error GraphQL con reintento (E2E-07). Resultado: **9/9 criterios (100 %)**. Este porcentaje representa cobertura de escenarios de aceptación, no instrumentación de líneas JavaScript de Cypress.

## Verificaciones complementarias

- `npm run lint`: aprobado.
- `npm run build`: aprobado.
- `npm test`: 24 pruebas aprobadas.
- `npm run test:coverage`: aprobado; supera todos los umbrales.
- `npm run test:e2e`: 7 de 7 pruebas aprobadas. Cypress informa que Electron está obsoleto para futuras versiones; la ejecución actual finaliza correctamente.

## Ejecución local

Para desarrollo con MSW:

```bash
npm run dev
```

Para ejecutar Cypress, inicia el servidor de modo E2E en una terminal:

```bash
npm run dev:e2e
```

Y ejecuta la suite desde otra:

```bash
npm run test:e2e
```
