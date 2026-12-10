## 1. Postman y Newman - TestYard

### TY-01 - Consultar usuarios

| Campo | Valor |
|---|---|
| Test ID | TY-01 |
| Application | TestYard |
| Test Name | Consultar usuarios |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. |
| Test Steps | Enviar GET `/api/users`. Revisar el código y el cuerpo de la respuesta. |
| Expected Result | HTTP 200, JSON, success=true, data es un arreglo no vacío; el primer usuario contiene id, name y job. |
| Actual Result | HTTP 200 y validaciones de estructura exitosas. |
| Status | Pass |

### TY-02 - Crear usuario válido

| Campo | Valor |
|---|---|
| Test ID | TY-02 |
| Application | TestYard |
| Test Name | Crear usuario válido |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. |
| Test Steps | Enviar POST `/api/users` con name=Alejandra QA y job=QA Automation Engineer. Guardar el ID generado. |
| Expected Result | HTTP 201, success=true, ID numérico y datos iguales a los enviados. |
| Actual Result | HTTP 201; usuario creado y datos validados. |
| Status | Pass |

### TY-03 - Consultar usuario creado

| Campo | Valor |
|---|---|
| Test ID | TY-03 |
| Application | TestYard |
| Test Name | Consultar usuario creado |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Usuario creado en TY-02. |
| Test Steps | Enviar GET `/api/users/{{generated_id}}`. Comparar ID, nombre y puesto. |
| Expected Result | HTTP 200, success=true y objeto con los datos del usuario creado. |
| Actual Result | HTTP 200; datos del usuario coincidentes. |
| Status | Pass |

### TY-04 - Actualizar usuario

| Campo | Valor |
|---|---|
| Test ID | TY-04 |
| Application | TestYard |
| Test Name | Actualizar usuario |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Usuario creado en TY-02. |
| Test Steps | Enviar PUT `/api/users/{{generated_id}}` con name=Alejandra QA y job=Senior QA Automation Engineer. |
| Expected Result | HTTP 200, success=true, mismo ID y datos actualizados. |
| Actual Result | HTTP 200; datos actualizados e ID conservado. |
| Status | Pass |

### TY-05 - Eliminar usuario de prueba

| Campo | Valor |
|---|---|
| Test ID | TY-05 |
| Application | TestYard |
| Test Name | Eliminar usuario de prueba |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Usuario existente de la secuencia anterior. |
| Test Steps | Enviar DELETE `/api/users/{{generated_id}}`. Revisar la respuesta. |
| Expected Result | HTTP 204 sin cuerpo de respuesta. |
| Actual Result | HTTP 204 sin contenido. |
| Status | Pass |

### TY-06 - Consultar usuario inexistente

| Campo | Valor |
|---|---|
| Test ID | TY-06 |
| Application | TestYard |
| Test Name | Consultar usuario inexistente |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Usuario eliminado en TY-05. |
| Test Steps | Enviar GET `/api/users/{{generated_id}}` con el ID eliminado. |
| Expected Result | HTTP 404, success=false, mensaje User not found y sin data. |
| Actual Result | HTTP 404 y mensaje esperado. |
| Status | Pass |

### TY-07 - Enviar información incompleta

| Campo | Valor |
|---|---|
| Test ID | TY-07 |
| Application | TestYard |
| Test Name | Enviar información incompleta |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. |
| Test Steps | Enviar POST `/api/users` con name y sin job. |
| Expected Result | HTTP 400, success=false, Validation failed, error del campo job con job is required y sin data. |
| Actual Result | HTTP 400; error del campo obligatorio validado. |
| Status | Pass |

### TY-08 - Consultar perfil sin autenticación

| Campo | Valor |
|---|---|
| Test ID | TY-08 |
| Application | TestYard |
| Test Name | Consultar perfil sin autenticación |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. No enviar token de autenticación. |
| Test Steps | Enviar GET `/api/auth/profile` sin credenciales de autenticación. |
| Expected Result | HTTP 401, success=false, mensaje que contiene Authentication required y sin data. |
| Actual Result | HTTP 401; acceso rechazado. |
| Status | Pass |

## 2. Postman y Newman - Toolshop

### TS-01 - Consultar productos

| Campo | Valor |
|---|---|
| Test ID | TS-01 |
| Application | Toolshop |
| Test Name | Consultar productos |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Enviar GET `/products`. Revisar la lista y guardar ID, nombre y precio del primer producto. |
| Expected Result | HTTP 200, JSON, data no vacío con id, name y price. |
| Actual Result | HTTP 200; lista de productos validada. |
| Status | Pass |

### TS-02 - Consultar detalle de producto

| Campo | Valor |
|---|---|
| Test ID | TS-02 |
| Application | Toolshop |
| Test Name | Consultar detalle de producto |
| Preconditions | API de Toolshop disponible. ID obtenido en TS-01. |
| Test Steps | Enviar GET `/products/{{product_id}}`. Comparar ID, nombre y precio. |
| Expected Result | HTTP 200, objeto con los datos del producto solicitado. |
| Actual Result | HTTP 200; datos coincidentes. |
| Status | Pass |

### TS-03 - Consultar categorías

| Campo | Valor |
|---|---|
| Test ID | TS-03 |
| Application | Toolshop |
| Test Name | Consultar categorías |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Enviar GET `/categories`. Revisar la estructura de la respuesta. |
| Expected Result | HTTP 200, JSON, arreglo no vacío; primer elemento con id y name. |
| Actual Result | HTTP 200; categorías validadas. |
| Status | Pass |

### TS-04 - Consultar marcas

| Campo | Valor |
|---|---|
| Test ID | TS-04 |
| Application | Toolshop |
| Test Name | Consultar marcas |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Enviar GET `/brands`. Revisar la estructura de la respuesta. |
| Expected Result | HTTP 200, JSON, arreglo no vacío; primer elemento con id y name. |
| Actual Result | HTTP 200; marcas validadas. |
| Status | Pass |

### TS-05 - Buscar producto

| Campo | Valor |
|---|---|
| Test ID | TS-05 |
| Application | Toolshop |
| Test Name | Buscar producto |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Enviar GET `/products/search?q=hammer`. Revisar los nombres de los resultados. |
| Expected Result | HTTP 200, JSON, resultados no vacíos con id, name y price; nombres contienen hammer. |
| Actual Result | HTTP 200; resultados correspondientes a la búsqueda. |
| Status | Pass |

### TS-06 - Login con credenciales válidas

| Campo | Valor |
|---|---|
| Test ID | TS-06 |
| Application | Toolshop |
| Test Name | Login con credenciales válidas |
| Preconditions | API de Toolshop disponible. Cuenta de demostración disponible. |
| Test Steps | Enviar POST `/users/login` con las credenciales válidas de demostración. |
| Expected Result | HTTP 200, access_token no vacío de tipo string y sin password. |
| Actual Result | HTTP 200; token recibido y validado. |
| Status | Pass |

### TS-07 - Login con credenciales incorrectas

| Campo | Valor |
|---|---|
| Test ID | TS-07 |
| Application | Toolshop |
| Test Name | Login con credenciales incorrectas |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Enviar POST `/users/login` con credenciales incorrectas. |
| Expected Result | HTTP 401, JSON, sin access_token ni password. |
| Actual Result | HTTP 401; autenticación rechazada. |
| Status | Pass |

## 3. Playwright API - TestYard

### TY-API-01 - Consultar usuarios

| Campo | Valor |
|---|---|
| Test ID | TY-API-01 |
| Application | TestYard |
| Test Name | Consultar usuarios |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Variable TESTYARD_SANDBOX_ID configurada. |
| Test Steps | Realizar GET `/api/users` con Playwright. Obtener el JSON y validar el primer usuario. |
| Expected Result | HTTP 200, success=true, arreglo no vacío con id, name y job. |
| Actual Result | HTTP 200; validaciones exitosas. |
| Status | Pass |

### TY-API-02 - Crear usuario válido

| Campo | Valor |
|---|---|
| Test ID | TY-API-02 |
| Application | TestYard |
| Test Name | Crear usuario válido |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. |
| Test Steps | Realizar POST `/api/users` con name=Alejandra QA y job=QA Automation Engineer. Comparar respuesta con los datos enviados. |
| Expected Result | HTTP 201, success=true, ID numérico y nombre y puesto coincidentes. |
| Actual Result | HTTP 201; usuario creado correctamente. |
| Status | Pass |

### TY-API-03 - Consultar usuario específico

| Campo | Valor |
|---|---|
| Test ID | TY-API-03 |
| Application | TestYard |
| Test Name | Consultar usuario específico |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Usuario con ID 13 existente. |
| Test Steps | Realizar GET `/api/users/13`. Validar el objeto y comparar el ID. |
| Expected Result | HTTP 200, success=true, objeto con id, name y job; ID 13. |
| Actual Result | HTTP 200; usuario consultado correctamente. |
| Status | Pass |

### TY-API-04 - Actualizar usuario

| Campo | Valor |
|---|---|
| Test ID | TY-API-04 |
| Application | TestYard |
| Test Name | Actualizar usuario |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. Usuario con ID 13 existente. |
| Test Steps | Realizar PUT `/api/users/13` con name=Alejandra QA y job=Senior QA Automation Engineer. Comparar los datos recibidos. |
| Expected Result | HTTP 200, success=true, objeto con ID 13 y datos actualizados. |
| Actual Result | HTTP 200; datos actualizados correctamente. |
| Status | Pass |

### TY-API-05 - Validar respuesta de error

| Campo | Valor |
|---|---|
| Test ID | TY-API-05 |
| Application | TestYard |
| Test Name | Validar respuesta de error |
| Preconditions | API disponible y sandbox configurado mediante X-Sandbox. |
| Test Steps | Realizar POST `/api/users` con name=Alejandra QA y sin job. |
| Expected Result | HTTP 400, success=false, Validation failed, error de job y sin data. |
| Actual Result | HTTP 400; validaciones de error exitosas. |
| Status | Pass |

## 4. Playwright API - Toolshop

### TS-API-01 - Consultar productos

| Campo | Valor |
|---|---|
| Test ID | TS-API-01 |
| Application | Toolshop |
| Test Name | Consultar productos |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Realizar GET `/products`. Validar data y las propiedades del primer producto. |
| Expected Result | HTTP 200, arreglo data no vacío con id, name y price. |
| Actual Result | HTTP 200; estructura validada. |
| Status | Pass |

### TS-API-02 - Consultar categorías

| Campo | Valor |
|---|---|
| Test ID | TS-API-02 |
| Application | Toolshop |
| Test Name | Consultar categorías |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Realizar GET `/categories`. Validar directamente el arreglo recibido. |
| Expected Result | HTTP 200, arreglo no vacío; primer elemento con id y name. |
| Actual Result | HTTP 200; categorías validadas. |
| Status | Pass |

### TS-API-03 - Consultar marcas

| Campo | Valor |
|---|---|
| Test ID | TS-API-03 |
| Application | Toolshop |
| Test Name | Consultar marcas |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Realizar GET `/brands`. Validar directamente el arreglo recibido. |
| Expected Result | HTTP 200, arreglo no vacío; primer elemento con id y name. |
| Actual Result | HTTP 200; marcas validadas. |
| Status | Pass |

### TS-API-04 - Consultar un producto específico

| Campo | Valor |
|---|---|
| Test ID | TS-API-04 |
| Application | Toolshop |
| Test Name | Consultar un producto específico |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Realizar GET `/products`, obtener el ID del primer producto y realizar GET `/products/{id}`. Comparar ambas respuestas. |
| Expected Result | HTTP 200 en ambas solicitudes; objeto con ID, nombre y precio coincidentes. |
| Actual Result | HTTP 200; datos del producto coincidentes. |
| Status | Pass |

### TS-API-05 - Validar autenticación con credenciales incorrectas

| Campo | Valor |
|---|---|
| Test ID | TS-API-05 |
| Application | Toolshop |
| Test Name | Validar autenticación con credenciales incorrectas |
| Preconditions | API de Toolshop disponible. |
| Test Steps | Realizar POST `/users/login` con correo inexistente y contraseña incorrecta. |
| Expected Result | HTTP 401, sin access_token ni password. |
| Actual Result | HTTP 401; autenticación rechazada. |
| Status | Pass |

## 5. Playwright UI - TestYard

### TY-UI-01 - Abrir página principal

| Campo | Valor |
|---|---|
| Test ID | TY-UI-01 |
| Application | TestYard |
| Test Name | Abrir página principal |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir la página principal de TestYard. Verificar título y encabezado. |
| Expected Result | Título contiene TestYard y encabezado principal visible. |
| Actual Result | Página principal visible y título correcto. |
| Status | Pass |

### TY-UI-02 - Completar formulario

| Campo | Valor |
|---|---|
| Test ID | TY-UI-02 |
| Application | TestYard |
| Test Name | Completar formulario |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir `/practice/inputs`. Completar nombre, apellido, correo, teléfono de 10 dígitos, contraseña de al menos 8 caracteres y edad válida. Seleccionar género y Canadá. Validar valores y presionar Submit. |
| Expected Result | Valores ingresados correctamente y mensaje de envío exitoso visible. |
| Actual Result | Campos validados y mensaje de éxito visible. |
| Status | Pass |

### TY-UI-03 - Validar formulario vacío

| Campo | Valor |
|---|---|
| Test ID | TY-UI-03 |
| Application | TestYard |
| Test Name | Validar formulario vacío |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir `/practice/inputs`. Presionar Submit sin completar los campos. Revisar los errores. |
| Expected Result | Mensaje general y errores de nombre, correo, teléfono, contraseña, edad, género y país visibles; sin mensaje de éxito. |
| Actual Result | Mensajes de validación visibles. |
| Status | Pass |

### TY-UI-04 - Interactuar con dropdown

| Campo | Valor |
|---|---|
| Test ID | TY-UI-04 |
| Application | TestYard |
| Test Name | Interactuar con dropdown |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir `/practice/dropdowns`. Seleccionar Banana en el dropdown de frutas. |
| Expected Result | Valor banana seleccionado y texto Selected: banana visible en el resultado. |
| Actual Result | Opción seleccionada y texto correcto. |
| Status | Pass |

### TY-UI-05 - Validar contenido dinámico

| Campo | Valor |
|---|---|
| Test ID | TY-UI-05 |
| Application | TestYard |
| Test Name | Validar contenido dinámico |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir `/practice/dynamic-loading`. Validar que el contenido esté oculto, presionar Start y esperar mediante las aserciones de Playwright. |
| Expected Result | Contenido inicialmente oculto y luego visible con texto Hello World!. |
| Actual Result | Contenido dinámico visible después de cargar. |
| Status | Pass |

## 6. Playwright UI - Toolshop

### TS-UI-01 - Abrir página principal

| Campo | Valor |
|---|---|
| Test ID | TS-UI-01 |
| Application | Toolshop |
| Test Name | Abrir página principal |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir la página principal de Toolshop. Validar título y primer producto del catálogo. |
| Expected Result | Título contiene Practice Software Testing y catálogo visible. |
| Actual Result | Página y catálogo visibles localmente. |
| Status | Pass |

### TS-UI-02 - Buscar producto

| Campo | Valor |
|---|---|
| Test ID | TS-UI-02 |
| Application | Toolshop |
| Test Name | Buscar producto |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Ingresar Hammer en el buscador y presionar Search. Validar el término mostrado y los nombres de los productos. |
| Expected Result | Resultados visibles relacionados con Hammer. |
| Actual Result | Búsqueda exitosa localmente después de retirar la validación del campo que se vacía al buscar. |
| Status | Pass |

### TS-UI-03 - Filtrar por categoría

| Campo | Valor |
|---|---|
| Test ID | TS-UI-03 |
| Application | Toolshop |
| Test Name | Filtrar por categoría |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Seleccionar la casilla Hammer. Validar que esté marcada y revisar los nombres de los productos. |
| Expected Result | Casilla marcada y productos correspondientes a Hammer. |
| Actual Result | Filtro aplicado y productos validados localmente. |
| Status | Pass |

### TS-UI-04 - Iniciar sesión correctamente

| Campo | Valor |
|---|---|
| Test ID | TS-UI-04 |
| Application | Toolshop |
| Test Name | Iniciar sesión correctamente |
| Preconditions | Aplicación disponible y navegador instalado. Variables TOOLSHOP_EMAIL y TOOLSHOP_PASSWORD configuradas con cuenta de demostración. |
| Test Steps | Abrir `/auth/login`. Ingresar credenciales válidas y presionar Login. |
| Expected Result | URL de account, título My account visible y sin mensaje de error. |
| Actual Result | Inicio de sesión exitoso localmente después de configurar las variables. |
| Status | Pass |

### TS-UI-05 - Login con credenciales incorrectas

| Campo | Valor |
|---|---|
| Test ID | TS-UI-05 |
| Application | Toolshop |
| Test Name | Login con credenciales incorrectas |
| Preconditions | Aplicación disponible y navegador instalado. |
| Test Steps | Abrir `/auth/login`. Ingresar correo inexistente y contraseña incorrecta. Presionar Login. |
| Expected Result | Mensaje de error visible que contiene invalid; permanece en la página de login. |
| Actual Result | Mensaje de error visible localmente. |
| Status | Pass |



## 7 Evidencia de ejecución

Fecha: 9 de diciembre de 2026.

Workflow: QA Automation CI.

Resultado: Success.

Ejecución:
https://github.com/alej-dur/qa-final-project/actions/runs/48457248888

