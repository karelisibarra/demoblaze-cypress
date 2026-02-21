EJERCICIO PRÁCTICO QA – AUTOMATIZACIÓN E2E
Framework: Cypress

1. Descripción general
El presente proyecto corresponde a una prueba de automatización E2E (End to End)
desarrollada con Cypress, cuyo objetivo es validar el flujo completo de compra en la
plataforma web https://www.demoblaze.com/.

La automatización cubre desde la selección de productos hasta la finalización exitosa
de la compra, simulando el comportamiento real de un usuario final y aplicando buenas
prácticas de automatización orientadas a calidad de software.

2. Alcance de la automatización
El flujo automatizado incluye:
- Acceso a la página principal de Demoblaze
- Selección y agregado de dos productos al carrito de compras
- Visualización y validación del contenido del carrito
- Completar el formulario de compra
- Finalización de la compra y validación del mensaje de confirmación

3. Tecnologías y herramientas utilizadas
- Cypress (Framework de automatización E2E)
- JavaScript
- Node.js
- Visual Studio Code
- Fixtures para manejo de datos de prueba

4. Requisitos del entorno
- Node.js (versión LTS)
- NPM
- Visual Studio Code
- Navegador Google Chrome
- Conexión a internet

5. Instalación del proyecto
1. Descargar o descomprimir el proyecto
2. Abrir la carpeta raíz del proyecto en Visual Studio Code
3. Abrir una terminal integrada
4. Ejecutar el siguiente comando para instalar dependencias:
   npm install

6. Ejecución de las pruebas
Ejecución en modo interactivo:
   npx cypress open
- Seleccionar E2E Testing
- Seleccionar el navegador Chrome
- Ejecutar el archivo compra.cy.js

Ejecución en modo headless:
   npx cypress run

7. Gestión de datos de prueba
Los datos utilizados para el formulario de compra se gestionan mediante fixtures
(cypress/fixtures/compra.json), lo que permite desacoplar la información del código
y mejorar la mantenibilidad y reutilización de las pruebas.

8. Evidencias
Cypress genera automáticamente evidencias visuales (videos y screenshots) únicamente
cuando las pruebas se ejecutan en modo headless o cuando ocurre un fallo durante la
ejecución. En este ejercicio, al ejecutarse correctamente el flujo E2E, no se generaron
archivos adicionales en las carpetas de evidencias.

9. Estructura del proyecto
- cypress/e2e: contiene los casos de prueba E2E
- cypress/fixtures: contiene los datos de prueba
- cypress/support: configuraciones y comandos de soporte
- README.txt y CONCLUSIONES.txt: documentación del ejercicio
