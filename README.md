# Calculadora Multifuncional — Vue 3

Aplicación mobile-first desarrollada en Vue 3 que combina una calculadora básica con memoria, un conversor de divisas en tiempo real y un módulo de información meteorológica.

## Índice

- [Mockup de referencia](#mockup-de-referencia)
- [Funcionalidades](#funcionalidades)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Variables de entorno](#variables-de-entorno)
- [Testing](#testing)
- [Despliegue](#despliegue)
- [Autora](#autora)

## Mockup de referencia

Diseño inicial generado con Lovable y utilizado como referencia visual para el desarrollo de la aplicación.

![Mockup de referencia](./capturas/01-lovable-mockup.png)

## Funcionalidades

### Calculadora

- Operaciones básicas: suma, resta, multiplicación y división.
- Punto decimal y control de errores, como la división entre cero.
- Memoria:
  - `M+`: sumar a memoria.
  - `MR`: recuperar memoria.
  - `MC`: borrar memoria.
- Gestión de la memoria mediante Pinia.

### Conversor de divisas

- Conversión en tiempo real entre EUR, USD y JPY.
- Datos obtenidos de la API de CurrencyFreaks.
- Selector de moneda de origen.
- Conversión simultánea a dos monedas de destino.

### El Tiempo

- Información meteorológica nacional o de Asturias.
- Datos obtenidos de la API de el-tiempo.net.
- Selector de ciudad dentro del ámbito elegido.
- Iconos adaptados al estado del cielo.

## Tecnologías

- Vue 3
- Composition API
- Pinia
- Axios
- Vite
- Vitest
- Vue Test Utils
- Playwright

## Arquitectura

Aunque el proyecto no sigue una estructura MVC con carpetas separadas, mantiene una separación clara de responsabilidades:

- **Modelo:** estado reactivo (`ref`, `computed`), store de Pinia (`src/stores/memoria.js`) y funciones de transformación de los datos obtenidos de las APIs.
- **Vista:** bloques `template` de los componentes Vue.
- **Controlador:** funciones que gestionan las interacciones del usuario, como `pulsarNumero`, `calcular` o `cambiarAmbito`.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/gmp395/calculadora-multifuncional.git
cd calculadora-multifuncional
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar la aplicación en desarrollo:

```bash
npm run dev
```

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto e introduce tu propia API key de CurrencyFreaks:

```env
VITE_CURRENCYFREAKS_API_KEY=tu_key_aqui
```

La API de el-tiempo.net no requiere API key.

## Testing

### Tests unitarios

Se realizaron tests unitarios con Vitest sobre los tres componentes principales de la aplicación: Calculadora, Conversor de Divisas y El Tiempo.

```bash
npm run test:unit
```

![Tests unitarios](./capturas/02-tests-passing.png)

### Tests end-to-end

También se realizaron tests end-to-end con Playwright, simulando la interacción de un usuario con la aplicación completa sobre Chromium, Firefox y WebKit.

```bash
npx playwright test
```

![Tests end-to-end](./capturas/03-e2e-tests-passing.png)

## Despliegue

La aplicación está desplegada mediante GitHub Pages:

[Ver aplicación](https://gmp395.github.io/calculadora-multifuncional/)

## Autora

[![GitHub](https://img.shields.io/badge/GitHub-gmp395-181717?logo=github&logoColor=white)](https://github.com/gmp395)