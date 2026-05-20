# Validador de Producción Rural

## Descripción

Este proyecto consiste en una mini-solución web para validar registros de producción rural antes de guardarlos o reportarlos.

La herramienta permite ingresar información básica como producto, cantidad, unidad de medida, día de registro y responsable. Luego el sistema revisa si los datos están completos y si la cantidad ingresada es válida.

El proyecto fue desarrollado usando HTML, CSS y JavaScript.

---

## Estructura del proyecto

artefacto-diagnostico-web/

├── README.md  
├── index.html  
├── css/  
│   └── styles.css  
└── js/  
    └── app.js  

---

## Funciones principales

El sistema permite:

- Ingresar el nombre del producto.
- Ingresar la cantidad producida.
- Ingresar la unidad de medida.
- Ingresar el día de registro.
- Ingresar el responsable.
- Validar campos vacíos.
- Validar cantidades negativas o iguales a cero.
- Detectar cantidades inusuales.
- Mostrar mensajes de error, advertencia o éxito.
- Presentar un resumen del registro cuando la información es válida.

---

## Cómo ejecutar el proyecto

1. Abrir la carpeta `artefacto-diagnostico-web` en Visual Studio Code.
2. Abrir el archivo `index.html`.
3. Ejecutarlo con Live Server o abrirlo directamente en el navegador.
4. Ingresar datos de prueba en el formulario.
5. Abrir la consola del navegador con F12 o Ctrl + Shift + I.
6. Verificar que no aparezcan errores en rojo.

---

## Casos de prueba realizados

### Caso 1: registro válido

Datos usados:

- Producto: leche
- Cantidad: 25
- Unidad de medida: litros
- Día de registro: fecha actual
- Responsable: Sara

Resultado esperado:

El sistema muestra un mensaje de éxito y presenta el resumen del registro.

### Caso 2: campos vacíos

Datos usados:

- Se deja uno o varios campos vacíos.

Resultado esperado:

El sistema muestra el mensaje: “Error: todos los campos son obligatorios.”

### Caso 3: cantidad negativa

Datos usados:

- Producto: maíz
- Cantidad: -5
- Unidad: kilos

Resultado esperado:

El sistema muestra una advertencia indicando que la cantidad debe ser mayor que cero.

### Caso 4: cantidad inusual

Datos usados:

- Producto: café
- Cantidad: 15000
- Unidad: kilos

Resultado esperado:

El sistema muestra una advertencia indicando que la cantidad parece inusual.

---

## Herramientas utilizadas

- Visual Studio Code.
- Navegador web.
- Consola del navegador.
- Inspector del navegador.
- Live Server como herramienta opcional.
- HTML, CSS y JavaScript.

---

## Reflexión final

### 1. ¿Qué error fue más difícil de detectar durante el desarrollo?

El error más difícil fue controlar bien los datos numéricos, porque no basta con escribir una cantidad; también se debe revisar si está vacía, si es negativa, si es igual a cero o si parece demasiado alta.

### 2. ¿Qué herramienta te ayudó más a revisar el funcionamiento del proyecto?

La consola del navegador ayudó bastante porque permite revisar si el JavaScript tiene errores. También sirve para confirmar que la página funciona sin errores en rojo.

### 3. ¿Por qué es importante validar los datos antes de procesarlos?

Es importante porque evita que se guarde información incorrecta. Si una persona escribe datos incompletos o cantidades negativas, el reporte final puede salir mal.

### 4. ¿Qué diferencia encontraste entre un error visible y un error lógico?

Un error visible aparece en pantalla o en la consola, por ejemplo cuando falta un campo. Un error lógico puede ser más difícil porque el sistema funciona, pero entrega un resultado incorrecto.

### 5. ¿Cómo podrías mejorar este artefacto en una siguiente versión?

Se podría mejorar agregando una tabla para guardar varios registros, almacenamiento local y reportes automáticos por producto.

### 6. ¿Cómo se relaciona esta actividad con la creación de páginas web reales?

Se relaciona porque en una página web real siempre se deben validar los datos antes de guardarlos. También es importante probar el sistema, revisar errores y mostrar mensajes claros al usuario.
