# Proyecto Final - QA Automation Framework

## 1. Nombre del proyecto

QA-FINAL-PROJECT

## 2. Descripción 

El proyecto consiste en la automatización de pruebas de dos aplicaciones web, TestYard y Toolshop, utilizando las diferentes herramientas y conocimientos adquiridos durante el curso.

Para el desarrollo del proyecto se realizaron pruebas de API utilizando
Postman, Newman y Playwright. También se realizaron pruebas de interfaz
gráfica con Playwright, utilizando el patrón de diseño Page Object Model (POM) para mantener una mejor organización del código.

Por último, se configuró un pipeline de integración continua mediante GitHub Actions, con el fin de automatizar la ejecución de las pruebas cada vez que se realicen cambios en el repositorio.

### Aplicaciones utilizadas

- TestYard: https://testyard.onrender.com/
- Toolshop: https://practicesoftwaretesting.com/
- Toolshop API: https://api.practicesoftwaretesting.com/

## 3. Objetivos

### Objetivo general

Implementar una solución de QA Automation utilizando herramientas
open source para automatizar pruebas de APIs y aplicaciones web,
integrando su ejecución en un proceso de Continuous Integration.

### Objetivos específicos

- Comprender cómo validar servicios REST.
- Diseñar colecciones de pruebas utilizando Postman.
- Ejecutar colecciones mediante Newman.
- Automatizar pruebas de API utilizando Playwright.
- Automatizar flujos funcionales de una aplicación web.
- Aplicar buenas prácticas de organización de pruebas.
- Implementar un workflow de CI con GitHub Actions.
- Generar reportes y evidencias de ejecución.

## 4. Tecnologías utilizadas

| Tecnología | Uso dentro del proyecto |
|---|---|
| JavaScript | Desarrollo de las pruebas automatizadas. |
| Node.js | Ejecución de JavaScript. |
| npm | Instalación de dependencias y ejecución de comandos. |
| Postman | Creación de colecciones y pruebas de API. |
| Newman | Ejecución de las colecciones desde la terminal. |
| Newman Reporter HTML Extra | Generación de reportes HTML. |
| Playwright | Automatización de pruebas API y UI. |
| Git | Control de versiones. |
| GitHub | Almacenamiento del repositorio. |
| GitHub Actions | Integración continua. |
| Visual Studio Code | Desarrollo del proyecto. |
| YAML | Configuración del pipeline. |
| Markdown | Documentación del proyecto. |

## 5. Requisitos de instalación

Para poder ejecutar el proyecto se requiere tener instalado:

- Node.js
- npm.
- Git.
- Visual Studio Code
- Postman, en caso de querer ejecutar las colecciones manualmente.

También se requiere conexión a Internet, ya que las pruebas se realizan sobre aplicaciones web externas.

## 6. Instalación de dependencias

Para comenzar, se debe clonar el repositorio utilizando el
siguiente comando:

```bash
git clone https://github.com/alej-dur/qa-final-project.git
```

Una vez clonado, se debe ingresar a la carpeta del proyecto:

```bash
cd qa-final-project
```

Instalar las dependencias del proyecto:

```bash
npm ci
```

Instalar Chromium para la ejecución de las pruebas UI:

```bash
npx playwright install chromium
```

Para verificar que Playwright se instaló correctamente:

```bash
npx playwright --version
```

## 7. Configuración de variables de entorno

Para la ejecución de algunas pruebas se requiere configurar
las siguientes variables de entorno:

| Variable | Descripción |
|---|---|
| TESTYARD_SANDBOX_ID | Identificador del sandbox utilizado en TestYard. |
| TOOLSHOP_EMAIL | Correo de la cuenta de demostración de Toolshop. |
| TOOLSHOP_PASSWORD | Contraseña de la cuenta de demostración de Toolshop. |

### Configuración local

En la terminal de PowerShell se deben ejecutar los siguientes comandos, sustituyendo los valores por los correspondientes:

```powershell
$env:TESTYARD_SANDBOX_ID = "sandbox_id"
$env:TOOLSHOP_EMAIL = "correo_demostracion"
$env:TOOLSHOP_PASSWORD = "contraseña_demostracion"
```

Estas variables se deben configurar en la misma terminal donde se van a ejecutar las pruebas, ya que al cerrar la sesión de PowerShell se pierden sus valores.

### Configuración de Postman

Para las pruebas de API se creó una colección llamada
QA Automation API Tests, la cual se divide en dos carpetas:

- TestYard API.
- Toolshop API.

También se crearon dos ambientes:

- TestYard Environment.
- Toolshop Environment.

La colección y los ambientes se encuentran dentro de la carpeta postman del proyecto.

Antes de ejecutar las pruebas se deben verificar las variables configuradas en cada ambiente.

### Configuración de GitHub Actions

Para que las pruebas puedan ejecutarse desde GitHub Actions, se configuraron las variables y secretos en:

Settings > Secrets and variables > Actions

Como variable del repositorio:

- TESTYARD_SANDBOX_ID

Como secretos del repositorio:

- TOOLSHOP_EMAIL
- TOOLSHOP_PASSWORD

Esto se realizó para evitar colocar las credenciales directamente en los archivos de las pruebas de Playwright.

## 8. Ejecución de las pruebas de Newman

Para ejecutar las pruebas de TestYard:

```bash
npm run test:postman:testyard
```

Para ejecutar las pruebas de Toolshop:

```bash
npm run test:postman:toolshop
```

Para ejecutar las pruebas de ambas aplicaciones:

```bash
npm run test:postman
```

También se puede utilizar el siguiente comando para ejecutar las 15 pruebas:

```bash
npm run test:newman
```

## 9. Ejecución de las pruebas de Playwright API

Las pruebas API se encuentran dentro de la carpeta tests/api.

Para ejecutar todas las pruebas:

```bash
npm run test:api
```

También se puede utilizar el comando:

```bash
npx playwright test tests/api
```

En caso de querer ejecutar únicamente las pruebas de TestYard:

```bash
npx playwright test tests/api/testyard-api.spec.js
```

Para ejecutar únicamente las pruebas de Toolshop:

```bash
npx playwright test tests/api/toolshop-api.spec.js
```

## 10. Ejecución de las pruebas de Playwright UI

Las pruebas de interfaz gráfica se encuentran dentro de
la carpeta tests/ui.

Para estas pruebas se utilizó el patrón Page Object Model,
separando los localizadores y las acciones de cada página
de los escenarios y sus respectivas validaciones.

Las clases utilizadas se encuentran en la carpeta pages:

- TestYardPage.js
- ToolshopHomePage.js
- ToolshopLoginPage.js

Para ejecutar todas las pruebas UI:

```bash
npm run test:ui
```

También se puede utilizar el siguiente comando:

```bash
npx playwright test tests/ui
```

En caso de querer visualizar el navegador durante la ejecución:

```bash
npx playwright test tests/ui --headed
```

Para ejecutar todas las pruebas API y UI de Playwright:

```bash
npm test
```

## 11. Reportes

### Reportes de Newman

Para Newman se configuró la generación de reportes en formato HTML y XML, con el fin de poder visualizar los resultados de las pruebas de una forma más sencilla.

Los reportes se generan dentro de la carpeta reports:

- testyard-report.html
- testyard-results.xml
- toolshop-report.html
- toolshop-results.xml

Los reportes HTML permiten visualizar las solicitudes realizadas,la cantidad de validaciones exitosas, fallidas y los tiempos de ejecución.

Los archivos XML utilizan el formato JUnit.

### Reportes de Playwright

Para visualizar los resultados de las pruebas de Playwright
se debe ejecutar el siguiente comando:

```bash
npx playwright show-report
```

Este comando permite abrir el reporte HTML en el navegador,
donde se pueden identificar las pruebas exitosas y fallidas.

Los reportes generados localmente se encuentran en la carpeta playwright-report y las evidencias en test-results.

También se configuró Playwright para conservar las trazas
cuando una prueba falla, lo que permite revisar las acciones realizadas e identificar el motivo del error.

### Reportes de GitHub Actions

Dentro del pipeline se configuró la publicación de los reportes y evidencias mediante artifacts.

Para consultar estos reportes se debe:

1. Ingresar al repositorio de GitHub.
2. Seleccionar la sección Actions.
3. Seleccionar la ejecución que se desea revisar.
4. Buscar la sección Artifacts.
5. Descargar el archivo qa-test-reports.

Los reportes de Playwright API y UI se generan en carpetas
separadas para evitar que uno sobrescriba al otro.

Se configuró un periodo de retención de 7 días para los reportes.

Los reportes locales no se suben directamente al repositorio, ya que se encuentran excluidos mediante el archivo .gitignore.

## 12. Pipeline de GitHub Actions

Para la integración continua se creó el archivo ci.yml,
ubicado dentro de la carpeta .github/workflows.

El pipeline se configuró para que se ejecute automáticamente
al realizar un Push o Pull Request hacia la rama main.

También se configuró la opción workflow_dispatch para poder
ejecutar el pipeline manualmente desde GitHub Actions.

### Configuración de los runners

Durante las primeras ejecuciones del pipeline se presentó
un problema con las pruebas UI de Toolshop, debido a que
Cloudflare bloqueaba el acceso a la aplicación desde
los servidores de GitHub.

Las pruebas funcionaban correctamente de forma local,
pero al ejecutarlas desde GitHub Actions se mostraba
una página de verificación con el título Just a moment,
lo que impedía acceder a los elementos de la aplicación.

Para identificar este error se agregó una validación
dentro de las clases ToolshopHomePage y ToolshopLoginPage.

Posteriormente, se configuró un self-hosted runner en
un ambiente Windows, con el fin de ejecutar las pruebas
de interfaz gráfica de Toolshop desde un ambiente
en el que las pruebas funcionaban correctamente.

### Distribución de los jobs

El pipeline se divide en dos jobs:

#### automation-tests

Se ejecuta utilizando un runner de GitHub con Ubuntu.

Dentro de este job se realizan las siguientes actividades:

1. Descargar el repositorio.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Instalar Chromium.
5. Crear la carpeta de reportes.
6. Ejecutar las pruebas Newman de TestYard.
7. Ejecutar las pruebas Newman de Toolshop.
8. Ejecutar las pruebas API de Playwright.
9. Ejecutar las pruebas UI de TestYard.
10. Publicar los reportes y evidencias.

#### toolshop-ui-tests

Se ejecuta utilizando un self-hosted runner con Windows.

Dentro de este job se realizan las siguientes actividades:

1. Descargar el repositorio.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Instalar Chromium.
5. Crear la carpeta de reportes.
6. Ejecutar las pruebas UI de Toolshop.
7. Publicar los reportes y evidencias.

Por motivos de seguridad, este job únicamente se ejecuta
al realizar un Push hacia la rama main o una ejecución
manual desde dicha rama.

### Requisitos del self-hosted runner

Para ejecutar las pruebas UI de Toolshop mediante
GitHub Actions, el runner debe estar conectado y disponible.

Para iniciar el runner desde PowerShell:

```powershell
cd C:\actions-runner
.\run.cmd
```

El equipo debe permanecer encendido y conectado a Internet
durante la ejecución.

### Enlace al pipeline

https://github.com/alej-dur/qa-final-project/actions

## Estructura del proyecto

```text
qa-final-project/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── postman/
│   ├── collections/
│   │   └── QA Automation API Tests.postman_collection.json
│   └── environments/
│       ├── TestYard Environment.postman_environment.json
│       └── Toolshop Environment.postman_environment.json
│
├── pages/
│   ├── TestYardPage.js
│   ├── ToolshopHomePage.js
│   └── ToolshopLoginPage.js
│
├── tests/
│   ├── api/
│   │   ├── testyard-api.spec.js
│   │   └── toolshop-api.spec.js
│   └── ui/
│       ├── testyard-ui.spec.js
│       └── toolshop-ui.spec.js
│
├── reports/
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
├── TEST_PLAN.md
├── TEST_CASES.md
└── README.md
```

## Documentación adicional

- TEST_PLAN.md: contiene la planificación, el alcance y el
  inventario de endpoints utilizados durante el proyecto.

- TEST_CASES.md: contiene la documentación de los escenarios
  de prueba implementados y sus respectivos resultados.

## Incidencias durante la integración continua

Durante la primera ejecución del pipeline en GitHub Actions
se presentó un problema con las pruebas UI de Toolshop.

Las pruebas se ejecutaron correctamente de forma local,
pero al ejecutarlas desde GitHub Actions, la aplicación
mostró una página de verificación de Cloudflare, lo que
impidió que Playwright pudiera acceder a los elementos
necesarios para realizar las pruebas.

Como resultado, las seis pruebas UI de TestYard se
ejecutaron correctamente, mientras que las cinco pruebas
UI de Toolshop fallaron debido al bloqueo de acceso
al ambiente de pruebas.

## Autora

Alejandra Durán

Proyecto Final - QA Automation