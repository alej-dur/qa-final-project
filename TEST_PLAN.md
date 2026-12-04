# Test Plan – QA Automation

## 1. Nombre del proyecto

QA-FINAL-PROJECT.

## 2. Aplicaciones bajo prueba

Para el desarrollo del proyecto se utilizarán dos aplicaciones web que permiten realizar pruebas automatizadas.

### a- TestYard

TestYard es una aplicación web que permite realizar diferentes tipos de pruebas, tanto a nivel de interfaz gráfica como de API. Entre las funcionalidades disponibles se encuentran los formularios, las listas desplegables y la carga de elementos dinámicos.

Para las pruebas de API, TestYard dispone de un sandbox, el cual permite crear, modificar y eliminar datos de prueba sin afectar los datos de otros usuarios.

- **Aplicación:** https://testyard.onrender.com/
- **Documentación API:** https://testyard.onrender.com/practice/api-docs

### b- Toolshop

Toolshop es una aplicación web que simula una tienda en línea, donde se pueden consultar productos, realizar búsquedas, filtrar por categorías y marcas, iniciar sesión y agregar productos al carrito de compras.

Para las pruebas de API, la aplicación permite consultar información de productos, categorías y marcas, además de realizar pruebas relacionadas con el inicio de sesión.

- **Aplicación:** https://practicesoftwaretesting.com/
- **Documentación API:** https://api.practicesoftwaretesting.com/api/documentation

## 3. Objetivo de las pruebas

Implementar una solución de QA Automation utilizando
herramientas open source para automatizar pruebas de
APIs y aplicaciones web, integrando su ejecución en
un proceso de Continuous Integration.

## 4. Alcance

Para el desarrollo del proyecto se realizarán como mínimo 35 pruebas automatizadas entre TestYard y Toolshop, según las cantidades establecidas en los requisitos del proyecto.

Las pruebas se distribuirán de la siguiente manera:

| Herramienta | TestYard | Toolshop | Total |
| --- | ---: | ---: | ---: |
| Postman y Newman | 8 | 7 | 15 |
| Playwright API | 5 | 5 | 10 |
| Playwright UI | 5 | 5 | 10 |
| **Total** | **18** | **17** | **35** |

También se configurará un pipeline de integración continua utilizando GitHub Actions para ejecutar las pruebas de forma automática y generar reportes y evidencias de los resultados obtenidos..

## 5. Funcionalidades que serán probadas

Para seleccionar las funcionalidades que se van a probar, se tomó en cuenta lo observado durante la exploración de ambas aplicaciones y los requisitos del proyecto.

### a- TestYard

#### Pruebas de API

- Consulta del listado de usuarios.
- Creación de usuarios.
- Consulta de un usuario específico.
- Actualización de usuarios.
- Eliminación de usuarios.
- Consulta de usuarios inexistentes.
- Validación de información incompleta.
- Consulta de un perfil sin autenticación.

#### Pruebas de interfaz gráfica

- Carga de la página principal.
- Ingreso de información en formularios.
- Validación de campos obligatorios.
- Selección de opciones en listas desplegables.
- Visualización de elementos dinámicos.

### b- Toolshop

#### Pruebas de API

- Consulta del listado de productos.
- Consulta del detalle de un producto.
- Consulta de categorías.
- Consulta de marcas.
- Búsqueda de productos.
- Inicio de sesión con credenciales válidas.
- Inicio de sesión con credenciales incorrectas.

#### Pruebas de interfaz gráfica

- Visualización de la página principal y del catálogo.
- Búsqueda de productos.
- Filtrado de productos por categoría.
- Inicio de sesión con credenciales válidas.
- Validación del inicio de sesión con credenciales incorrectas.

## 6. Herramientas utilizadas

Para el desarrollo del proyecto se utilizarán las siguientes herramientas:

| Herramienta | Uso dentro del proyecto |
| --- | --- |
| Node.js | Ejecutar el código desarrollado en JavaScript. |
| JavaScript | Desarrollar las pruebas automatizadas. |
| npm | Instalar y administrar las dependencias del proyecto. |
| Visual Studio Code | Desarrollar el código y la documentación. |
| Postman | Crear y organizar las solicitudes y pruebas de API. |
| Newman | Ejecutar las colecciones de Postman desde la terminal. |
| Playwright | Automatizar las pruebas de API e interfaz gráfica. |
| Git | Mantener el control de versiones del proyecto. |
| GitHub | Almacenar el código y la documentación del proyecto. |
| GitHub CLI | Administrar el repositorio desde la terminal. |
| GitHub Actions | Automatizar la ejecución de las pruebas mediante integración continua. |
| Markdown | Elaborar la documentación del proyecto. |

## 7. Tipos de pruebas

### a- Pruebas de API

Para las pruebas de API se utilizarán Postman, Newman y Playwright. Se validará que los códigos HTTP y la información que devuelve cada endpoint sean los esperados según la documentación de cada aplicación.

### b- Pruebas de interfaz gráfica

Las pruebas de interfaz gráfica se realizarán con Playwright. Se probarán diferentes funcionalidades de ambas aplicaciones, como formularios, búsquedas, filtros e inicio de sesión.

### c- Pruebas positivas

Se probarán las funcionalidades utilizando datos válidos, como crear un usuario con todos los campos requeridos o iniciar sesión con las credenciales correctas.

### d- Pruebas negativas

Se probará qué sucede cuando se ingresan datos incorrectos, se dejan campos obligatorios vacíos o se consulta información que no existe.

### e- Pruebas de regresión

Se utilizará GitHub Actions para volver a ejecutar las pruebas cada vez que se realice un Push o Pull Request hacia la rama main y comprobar que los cambios realizados en el proyecto no afecten las pruebas que ya funcionan.


## 8. Criterios de aceptación

Para dar por finalizado el proyecto se deben cumplir los siguientes requisitos:

- Realizar como mínimo 15 pruebas con Postman y Newman.
- Realizar como mínimo 10 pruebas de API con Playwright.
- Realizar como mínimo 10 pruebas de interfaz gráfica con Playwright.
- Incluir pruebas con escenarios positivos y negativos.
- Verificar que los códigos HTTP y las respuestas obtenidas sean los esperados según la documentación de cada API.
- Utilizar variables para el manejo de los datos de prueba.
- Utilizar Page Object Model (POM) en las pruebas de interfaz gráfica.
- Generar reportes de Newman en formato JUnit.
- Generar reportes de Playwright en formato HTML.
- Contar con evidencias de las pruebas fallidas.
- Configurar un pipeline de integración continua con GitHub Actions.
- Verificar que las pruebas se ejecuten automáticamente al realizar un Push o Pull Request hacia la rama main.
- Verificar que los reportes se puedan consultar desde GitHub Actions.
- Documentar los casos de prueba y los resultados obtenidos.
- Mantener la estructura de carpetas y archivos solicitada para el proyecto.
- No incluir credenciales, tokens ni información confidencial en el repositorio.




## 9. Riesgos y limitaciones

### Riesgos

1. **Cambios en los endpoints:** Las pruebas de API pueden fallar si se modifican las rutas, los parámetros o las respuestas. 

2. **Cambios en la interfaz gráfica:** Si se modifica la interfaz de las aplicaciones, Playwright podría no encontrar los elementos. 

3. **Dependencia entre pruebas:** Si una prueba falla, puede afectar la ejecución de las siguientes.

4. **Problemas de autenticación:** El uso de credenciales incorrectas o tokens vencidos puede afectar la ejecución de las pruebas que requieren autenticación.

5. **Exposición de información confidencial:** Existe el riesgo de subir credenciales o tokens al repositorio de GitHub. Para evitarlo se utilizarán variables de entorno, .gitignore.


### Limitaciones

1. **Disponibilidad de las aplicaciones:** TestYard y Toolshop son aplicaciones externas, por lo que no se tiene control sobre su disponibilidad.

2. **Uso de datos compartidos:** No se podrán realizar operaciones que afecten los datos de otros usuarios. En TestYard se utilizará el sandbox y en Toolshop se evitará modificar los datos existentes.

3. **Conexión a Internet:** Para ejecutar las pruebas es necesario contar con una conexión a Internet.

4. **Alcance de las pruebas:** Las pruebas estarán limitadas a las funcionalidades y endpoints seleccionados para el proyecto, por lo que no se probarán todas las funcionalidades disponibles en ambas aplicaciones.


## 10. Inventario de endpoints

Para realizar el inventario de endpoints revisé la documentación de las APIs de TestYard y Toolshop. La selección se realizó tomando en cuenta las pruebas solicitadas en el proyecto.

### TestYard

**Base URL:** https://testyard.onrender.com

**Documentación:** https://testyard.onrender.com/practice/api-docs

Al revisar la documentación de TestYard encontré las siguientes categorías:

- Utilities.
- Files.
- Auth.
- Notes.
- Users.
- Shop.

Para este proyecto seleccioné las categorías Users y Auth, ya que las pruebas que se deben realizar están relacionadas con la gestión de usuarios y la autenticación.

En Users se pueden realizar operaciones con los métodos GET, POST, PUT, PATCH y DELETE. Para actualizar la información de los usuarios decidí utilizar PUT, ya que no es necesario utilizar ambos métodos de actualización para cumplir con los requisitos del proyecto.

De la categoría Auth seleccioné la consulta del perfil, para verificar qué sucede cuando se realiza una solicitud sin estar autenticado.

| ID | Método | Endpoint | Descripción |
| --- | --- | --- | --- |
| TY-EP-01 | GET | `/api/users` | Consultar el listado de usuarios. |
| TY-EP-02 | POST | `/api/users` | Crear un usuario. |
| TY-EP-03 | GET | `/api/users/{id}` | Consultar un usuario por su ID. |
| TY-EP-04 | PUT | `/api/users/{id}` | Actualizar la información de un usuario. |
| TY-EP-05 | DELETE | `/api/users/{id}` | Eliminar un usuario. |
| TY-EP-06 | GET | `/api/auth/profile` | Consultar el perfil de un usuario autenticado. |

Para crear un usuario se deben completar los campos `name` y `job`. Estos campos también se tomarán en cuenta para las pruebas negativas.

Se utilizará el sandbox de TestYard y el encabezado `X-Sandbox`, según corresponda, para realizar las pruebas sin afectar los datos de otros estudiantes.

### Toolshop

**Base URL:** https://api.practicesoftwaretesting.com

**Documentación:** https://api.practicesoftwaretesting.com/api/documentation

Al revisar la documentación de Toolshop seleccioné las siguientes categorías:

- Product.
- Brand.
- Category.
- User.

Para Product, Brand y Category seleccioné únicamente los endpoints con el método GET, debido a que las pruebas solicitadas consisten en consultar información y realizar búsquedas.

No se realizarán modificaciones en los productos, marcas o categorías, ya que los datos de la aplicación son compartidos.

Para User seleccioné el endpoint de inicio de sesión, el cual se utilizará para realizar las pruebas con credenciales correctas e incorrectas.

| ID | Método | Endpoint | Descripción |
| --- | --- | --- | --- |
| TS-EP-01 | GET | `/products` | Consultar el listado de productos. |
| TS-EP-02 | GET | `/products/{productId}` | Consultar un producto por su ID. |
| TS-EP-03 | GET | `/categories` | Consultar las categorías. |
| TS-EP-04 | GET | `/brands` | Consultar las marcas. |
| TS-EP-05 | GET | `/products/search` | Buscar productos. |
| TS-EP-06 | POST | `/users/login` | Iniciar sesión. |

Para las pruebas de inicio de sesión se utilizarán las cuentas de demostración de la aplicación.

## Nota: 

En total se seleccionaron 12 endpoints, seis de TestYard y seis de Toolshop.

Los mismos endpoints se podrán utilizar tanto en Postman como en Playwright, realizando pruebas con diferentes datos para validar escenarios positivos y negativos.

Antes de realizar cada prueba se revisarán los parámetros, encabezados, datos requeridos, autenticación y códigos HTTP esperados según la documentación de cada API.

