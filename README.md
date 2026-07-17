# Calculadora Multifuncional — Vue 3

Aplicación mobile-first desarrollada en Vue 3 que combina una calculadora básica con memoria, un conversor de divisas en tiempo real y un módulo de información meteorológica.

## Mockup de referencia

Diseño inicial generado con Lovable, usado como referencia visual:

<img src="./capturas/01-lovable-mockup.png" alt="Mockup del diseño" width="300">

## Funcionalidades

### Calculadora
- Operaciones básicas: suma, resta, multiplicación, división
- Punto decimal y control de errores (ej. división entre 0)
- Memoria: M+ (sumar a memoria), MR (recuperar), MC (borrar memoria), implementada con Pinia

### Conversor de Divisas
- Conversión en tiempo real entre EUR, USD y JPY
- Datos obtenidos de la API de CurrencyFreaks (currencyfreaks.com)
- Selector de moneda origen y dos monedas destino simultáneas

### El Tiempo
- Información meteorológica nacional o de Asturias
- Datos obtenidos de la API de el-tiempo.net
- Selector de ciudad dentro del ámbito elegido
- Icono según el estado del cielo (stateSky)

## Tecnologías

- Vue 3 (Composition API, script setup)
- Pinia (gestión de estado — memoria de la calculadora)
- Axios (llamadas a APIs externas)
- Vitest + @vue/test-utils (tests unitarios)
- Playwright (tests end-to-end)
- Vite

## Arquitectura

Aunque el proyecto no sigue una estructura MVC con carpetas separadas, sí refleja la misma separación de responsabilidades:

- **Modelo:** estado reactivo (ref, computed), el store de Pinia (src/stores/memoria.js) y las funciones de mapeo de datos (mapearTasas, mapearCiudad) que transforman los datos en bruto de las APIs.
- **Vista:** los bloques template de cada componente.
- **Controlador:** las funciones que gestionan eventos de usuario (pulsarNumero, calcular, cambiarAmbito, etc.) dentro de cada script setup.

## Instalación y ejecución

Clonar el repositorio:

    git clone https://github.com/gmp395/proyecto-individual-vue-calculadora.git
    cd proyecto-individual-vue-calculadora

Instalar dependencias:

    npm install

### Variables de entorno

Crea un archivo .env en la raíz del proyecto con tu propia API key de CurrencyFreaks:

    VITE_CURRENCYFREAKS_API_KEY=tu_key_aqui

Puedes obtener una key gratuita en currencyfreaks.com/signup — la API de el-tiempo.net no requiere key.

### Ejecutar en desarrollo

    npm run dev

## Testing

### Tests unitarios (Vitest)

Se realizaron tests unitarios con Vitest, cubriendo los tres componentes principales de la aplicación: la Calculadora, el Conversor de Divisas y El Tiempo, con un total de 10 tests.

    npm run test:unit

![<img src="./capturas/02-tests-passing.png" alt="Tests unitarios pasando" width="500">

### Tests end-to-end (Playwright)

Se realizaron también tests end-to-end con Playwright, simulando la interacción real de un usuario con la aplicación completa. En total, 12 tests ejecutados sobre tres navegadores distintos (Chromium, Firefox y WebKit).

    npx playwright test

<img src="./capturas/03-e2e-tests-passing.png" alt="Tests e2e pasando" width="500">

## Despliegue

La aplicación está desplegada en GitHub Pages: (https://gmp395.github.io/proyecto-individual-vue-calculadora/)

## Autora

Gema — https://github.com/gmp395
