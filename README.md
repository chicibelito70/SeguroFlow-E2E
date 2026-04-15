# Prueba Técnica - Automatización con Playwright

Esta es una prueba técnica que realicé utilizando Playwright para automatizar pruebas de navegación en el sitio web de Unit (unit.com.do). Me gustó mucho la prueba porque me permitió explorar conceptos avanzados de automatización web, manejo de elementos dinámicos y estrategias de reintento, lo que es muy útil en entornos reales donde los elementos pueden cargar de manera asíncrona.

Decidí culminar el proyecto implementando una estructura completa con Page Object Model, configuración optimizada, separación de datos de prueba y pruebas robustas que validan la funcionalidad de seguros de auto.

## ¿Qué hace esta prueba?

La prueba automatizada simula la navegación de un usuario en el sitio web de Unit, específicamente en la sección de seguros de auto. El flujo principal incluye:

1. **Navegación inicial**: Accede a la página principal de unit.com.do
2. **Validación de URL**: Confirma que se cargó correctamente la página
3. **Búsqueda y clic en botón "Auto"**: Localiza el botón de seguros de auto con reintentos (hasta 5 intentos) para manejar elementos que pueden aparecer dinámicamente
4. **Validación de sección**: Verifica que se muestre la tarjeta "Por Si Pierdes Tu Auto"
5. **Navegación a cobertura**: Hace clic en la tarjeta y navega a la página de "pérdida total"
6. **Validación final**: Confirma la presencia del botón "Cotiza" en la página de destino
7. **Llenado de formulario**: Completa el formulario de cotización con datos aleatorios (email, teléfono, cédula)
8. **Continuación del flujo**: Hace clic en "Siguiente" para avanzar en el proceso

## Estructura del proyecto

```
pruebatecnica/
├── package.json              # Dependencias y scripts del proyecto
├── playwright.config.ts      # Configuración de Playwright
├── tsconfig.json            # Configuración de TypeScript
├── tests/
│   ├── pages/               # Page Object Model
│   │   ├── BasePage.ts      # Clase base con métodos comunes
│   │   ├── HomePage.ts      # Página principal
│   │   └── AutoPage.ts      # Página de seguros de auto
│   └── specs/               # Especificaciones de pruebas
│       ├── auto-navigation.spec.ts  # Prueba principal
│       └── test-data.ts     # Datos de prueba y utilidades
├── playwright-report/        # Reportes HTML generados
└── test-results/            # Resultados detallados de pruebas
```

## Requisitos previos

Antes de ejecutar las pruebas, necesitas tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** (viene incluido con Node.js)

## Instalación

1. **Clona o descarga el proyecto** en tu máquina local

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

   Esto instalará:
   - `@playwright/test`: Framework de pruebas
   - `typescript`: Para soporte de TypeScript

3. **Instala los navegadores de Playwright**:
   ```bash
   npx playwright install
   ```

   Playwright descargará automáticamente Chromium, Firefox y WebKit.

## Configuración

La configuración está definida en `playwright.config.ts`:

- **Modo**: No headless (verás el navegador abrirse)
- **Viewport**: Móvil (390x844) para simular dispositivos móviles
- **Timeouts**: 60 segundos para pruebas, 10 segundos para expectativas
- **Base URL**: https://unit.com.do
- **Reportes**: Lista en consola + HTML en `playwright-report/`

## Cómo ejecutar las pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar en modo visible (headed)
```bash
npm run test:headed
```

### Ver el reporte HTML
Después de ejecutar las pruebas:
```bash
npm run test:report
```

Esto abrirá el reporte en tu navegador por defecto.

## Detalles técnicos

### Arquitectura Page Object Model
El proyecto utiliza el patrón Page Object Model para una mejor organización y mantenibilidad:

- **BasePage**: Métodos comunes de navegación y validación
- **HomePage**: Funcionalidades específicas de la página principal, incluyendo el clic con reintentos en el botón "Auto"
- **AutoPage**: Métodos para interactuar con la sección de seguros de auto (selección de cobertura, cotización, formulario)

### Datos de prueba
Los datos de prueba están centralizados en `test-data.ts`:
- Listas de emails y teléfonos de prueba
- Funciones para generar datos aleatorios (cédula dominicana)
- Constantes como la URL base

### Fixtures personalizadas
Se utilizan fixtures de Playwright (`test.extend`) para inyectar automáticamente las instancias de páginas en cada test, reduciendo código repetitivo.

### Estrategia de reintentos
La prueba implementa una estrategia robusta para hacer clic en el botón "Auto":

- Busca elementos con texto "Auto" usando XPath flexible
- Verifica visibilidad y posición del elemento
- Intenta clic con `force: true` si es necesario
- Reintenta hasta 5 veces con pausas para manejar elementos dinámicos
- Reintenta hasta 5 veces con pausas de 1.5 segundos
- Registra cada intento en la consola para debugging

### Page Object Model
- **BasePage**: Métodos comunes (navegación, clics, validaciones)
- **HomePage**: Específica para la página principal
- **AutoPage**: Específica para la sección de auto

### Validaciones
- URLs correctas
- Elementos visibles
- Textos esperados
- Navegación exitosa

## Posibles desafíos y soluciones

Durante el desarrollo, enfrenté desafíos comunes en automatización web:

1. **Elementos dinámicos**: Solucionado con reintentos y validaciones de visibilidad
2. **Cargas asíncronas**: Uso de `waitUntil: 'networkidle'` y timeouts apropiados
3. **Selectores frágiles**: XPath flexible que busca por contenido de texto
4. **Entorno móvil**: Configuración específica de viewport

## Conclusión

Esta prueba técnica me permitió demostrar habilidades en:
- Automatización de pruebas E2E
- Manejo de elementos dinámicos
- Estrategias de reintento y resiliencia
- Arquitectura de Page Object Model
- Configuración de Playwright
- TypeScript para mayor robustez

El proyecto está listo para ser ejecutado y puede servir como base para expandir las pruebas de automatización en el sitio de Unit.</content>
<parameter name="filePath">c:\Users\chici\Documents\proyects\pruebatecnica\README.md