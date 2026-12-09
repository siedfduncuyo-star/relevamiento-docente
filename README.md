# Relevamiento Docente V5 — Firebase
Subir todos los archivos de este ZIP al repositorio GitHub Pages existente, reemplazando los anteriores. No subir JSON de docentes ni HTML privado. Abrir la URL HTTPS de Pages. Ingresar con facultad@derecho.uncu.edu.ar. Si la base está vacía, importar una única vez el JSON privado V3 (o un respaldo más reciente de V4). Los siguientes accesos leen Firestore; no reimportar salvo que se quiera reemplazar toda la base. El botón Respaldo JSON permite guardar una copia manual. No hay respaldo programado ni historial completo. Cada guardado usa una transacción con revisión para impedir sobrescrituras concurrentes; ante conflicto repetir la edición. Se guarda un documento en relevamiento/base con límite de seguridad de 850 KB. No se guardan datos docentes en localStorage en V5. Requiere conexión a internet. Las reglas de Firestore deben limitar el acceso a la cuenta institucional verificada, como ya se configuró en consola. Verificar en dos sesiones y comprobar acceso denegado con otra cuenta antes de uso institucional. No usar la clave de una cuenta de servicio. El SDK web usa la configuración pública del proyecto. 

V5.1: reemplazar TODOS los archivos del ZIP en la misma carpeta del repositorio. Se agrega invalidación de caché y diagnóstico de arranque.

V5.2: edición del título académico desde cada integrante; el título se actualiza en todas sus cátedras. El turno se conserva al editar y se toma del bloque al agregar. No reimportar la base si ya está cargada en Firebase.

V5.3: nueva categoría Por extensión al final del orden institucional, disponible en edición y en los informes generales y por año. No modifica asignaciones existentes.

## V5.4
Descargar respaldo de Firebase antes de actualizar. Reemplazar archivos públicos. Iniciar sesión y usar Precargar dedicación y condición con el JSON privado V5.4. Solo completa campos vacíos de asignaciones compatibles; no reemplaza base, cargos ni títulos. No publicar JSON privado.

## V5.5
Quitar elimina una asignación (si es compartida, solo el turno seleccionado). Eliminar en Docentes borra la persona y sus asignaciones previa confirmación. Los gráficos SVG se generan desde la base vigente e incluyen pendientes; se imprimen con el informe. No cambia la estructura de Firebase ni requiere nueva importación. Hacer respaldo antes de actualizar.

## V5.6
- Logo institucional incluido. Subir también `logo-fd.png`.
- Confirmar/Reabrir desde la tabla; los cambios de identidad o título invalidan las confirmaciones de las asignaciones afectadas.
- Los nombres históricos con coma conservan su formato interno para compatibilidad con las precargas; se muestran nombre de pila y apellido. Los campos nuevos se guardan al editar.
- PDF seleccionable: total, años (todos o uno), cátedras (todas o una), completo. Los controles no se imprimen.
- No modificar reglas Firebase ni reimportar la base. Descargar respaldo antes de actualizar. Comprobar en el sitio publicado el inicio/cierre de sesión, confirmación, edición, sincronización y vista previa de impresión.

## V5.7
Se retira el botón de precarga laboral. Para una base vacía usar Importar datos con el JSON privado de precarga completa V5.6. Se conservan Respaldo JSON y Exportar informe PDF. No reimportar si ya hay datos vigentes.

## V5.8
El texto institucional se ubica a la izquierda del logo. Importar datos y Copia de seguridad solo aparecen tras verificar el acceso a Firestore. Exportar informe PDF queda visible sin sesión, pero exige iniciar sesión para acceder a los datos protegidos. No se modifican las reglas ni la base.

## V5.9
Edición directa del integrante existente: Nombre/s, Apellido/s, Email y campos académicos. El selector docente se conserva únicamente al agregar integrantes. Se mantiene el identificador docente y la conexión Firebase.

## V5.10
Por extensión es una propiedad de la asignación, independiente del cargo. Al marcarla se sugiere la categoría de la materia I para la II si existe una coincidencia única del docente y turno y el cargo está vacío. Los registros antiguos con categoría Por extensión conservan esa marca y requieren seleccionar el cargo real. No se modifican automáticamente datos de Firestore. Los informes cuentan las extensiones como subconjunto de las asignaciones, no como cargos adicionales.

## V5.11
Logo a la izquierda del texto. La consulta sin sesión y la exportación PDF requieren habilitar lectura pública del documento relevamiento/base mediante las reglas de Firestore. La edición sigue restringida a la cuenta institucional verificada. IMPORTANTE: la regla de lectura pública expone el documento entero, incluyendo nombres, emails, dedicaciones, condiciones y cualquier nota u otro dato almacenado, incluso fuera de la interfaz. Publicar esas reglas solamente si la Facultad autoriza difundir toda la base. Si se conserva la regla privada anterior, la aplicación exige sesión para leer. No publicar el JSON privado en GitHub. Ver instrucciones y reglas en el archivo separado.

## V5.12

Al agregar integrantes, el selector muestra Apellido/s, Nombre/s y ordena alfabéticamente por apellido y luego nombre (orden español). Los campos de carga y los listados conservan Nombre/s antes de Apellido/s. Sin cambios en Firebase.

## V5.13
Modo consulta por defecto incluso con sesión iniciada. Editar (junto a Cerrar sesión) habilita controles; Finalizar edición los oculta. Situación laboral por asignación: Activa por defecto, En licencia con motivo opcional de hasta 160 caracteres. Las licencias se ordenan al final de cada equipo y se incluyen en informes y gráficos. El registro docente resume las situaciones de sus asignaciones. Los registros previos sin campo se interpretan como Activa, sin reimportar. No incluir motivos sensibles si la lectura pública está habilitada: Firestore expone el documento completo.

## V5.14
Encabezado simplificado, acceso Ingresar sin mensajes rutinarios, cancelación de ventana de Google sin error técnico, pie eliminado. Poppins para títulos y Noto Sans para textos, tablas e informes impresos; fuentes web de Google con alternativas locales. Sin cambios en datos ni reglas Firebase.

## V5.15
El selector de integrantes comienza con + Agregar docente. Permite cargar una persona nueva y asignarla a la cátedra en una sola operación, incluso cuando el registro está vacío. Los docentes existentes conservan el orden por apellido.

### V5.16
Campos faltantes en rojo, pestaña Docentes pendientes exclusivamente en modo edición, con todas las asignaciones pendientes y acceso directo a editar y confirmar. El correo y los nombres también son necesarios para confirmar. Se permite guardar registros incompletos. Motivo de licencia opcional.

## V5.17
Docentes pendientes muestra asignaciones con datos faltantes o dudas explícitas, no todas las asignaciones sin confirmar. En Editar integrante, A confirmar abre las casillas Nombre/s, Apellido/s, Email, Título, Cargo, Dedicación y Condición. Las dudas se guardan por asignación (cátedra y turno); una confirmación expresa y completa las resuelve. Identidad y título siguen siendo compartidos por docente. Los registros previos no se marcan automáticamente salvo que falten datos. No requiere migración ni cambio de reglas.


## V5.18
Al agregar un integrante, el selector inicia en + Agregar docente, con los campos de identidad vacíos. La selección de docentes existentes sigue disponible en orden alfabético por apellido.

## V5.19
Cargo Por extensión con porcentaje 0/25/50/75/100 por asignación. Dedicación y condición no corresponden en ese cargo; los cargos convencionales mantienen su selector anterior. Los porcentajes faltantes requieren revisión.

## V5.20
Contador de docentes únicos por bloque de turno en cada cátedra y en el detalle del informe PDF. Los docentes de ambos turnos cuentan una vez en cada turno; se incluyen las licencias y los bloques sin integrantes muestran 0. No cambia la base, la configuración de Firebase ni las operaciones de edición.

## V5.21
Se elimina el selector separado Por extensión Sí/No. La extensión nueva se selecciona en Cargo docente y requiere porcentaje. Se conservan las marcas históricas de extensión al editar sin cambiar el cargo. No se realiza migración de datos. Incluye contadores por turno V5.20.


## V5.22
En el formulario de agregar o editar integrante, Título académico aparece inmediatamente después de Email y antes de Cargo docente. Sin cambios de datos ni lógica de guardado.


## V5.23
Orden jerárquico de extensiones en equipos y PDF: cargo de origen en materia precedente (si es inequívoco), o cargo convencional único del docente en la base. Si no se puede determinar, al final de los activos. Licencias al final como antes. Solo orden visual; sin modificación de datos ni estadísticas.

## Versión 5.24
- Informe web con pestañas: totales, años (comparación inicial y cinco años), detalle por cátedra.
- Títulos ordenados por frecuencia descendente en los gráficos. Nóminas desplegables por categoría en estadísticas totales y por año (docentes únicos para títulos; asignaciones para los demás indicadores).
- Compartir informe genera un enlace a la vista actual; no cambia permisos ni publica una copia de los datos. El destinatario necesita acceso según las reglas existentes de Firebase.
- El PDF conserva la selección de alcance, incluye comparación cuando se solicitan todos los años y omite las nóminas desplegables (el detalle por cátedra sigue disponible).
- Sin cambios en almacenamiento, reglas, formularios o datos existentes.

## 5.25
- Estadísticas exclusivamente de docentes asignados a espacios válidos. Los registros sin cátedra se conservan en Docentes.
- Optativas separadas en comparación, pestaña propia, totales y detalle anual. Los totales globales incluyen ambas clases sin duplicar personas.
- Gama azul de oscuro (mayor frecuencia) a claro; gris para faltantes. Nóminas debajo de cada categoría, por apellido.
- Registro único: Eliminar registro en modo edición, con confirmación del número de asignaciones afectadas.
- Sin migración de datos ni cambios en Firebase.

### V5.26
Se ocultan importación y copia de seguridad en el encabezado; se conserva internamente el código anterior. Compartir informe pasa al encabezado junto a Exportar informe PDF. Se retira el botón de impresión redundante y el mensaje de versión sincronizada. Cargos y títulos en estadísticas totales (y sus desgloses obligatorias/optativas) muestran cantidad, porcentaje y promedio por equipo curricular por turno, incluidos equipos vacíos. Para títulos el porcentaje usa personas únicas y el promedio usa participaciones únicas por equipo. Turnos sin especificar no se imputan al promedio. No requiere migración ni modifica Firebase.

### V5.27
Selector Claro/Oscuro disponible sin iniciar sesión, también al abrir un enlace compartido al informe. Preferencia local del navegador, sin modificar Firebase. El PDF mantiene el diseño claro.

### V5.29
- Cargos y títulos: cantidad y porcentaje en una línea, sin promedio por categoría.
- Condición: Por extensión en lugar de No corresponde (solo en estadísticas).
- Rótulos equivalentes para materias obligatorias y optativas en listados e informes.
- Conserva selector claro/oscuro de V5.27. Sin cambios de datos ni Firebase.

### V5.30
- Dr. y Dra. se agrupan como Dr/a únicamente en estadísticas, comparación y nóminas estadísticas, sin modificar los títulos registrados. Conserva la alineación de V5.29.

### V5.31
Los enlaces #vista=informe muestran exclusivamente Informe general, con identificación Carrera de Abogacía · Plan 2017, sin edición ni navegación administrativa. Los permisos de Firestore siguen vigentes; si la lectura pública no está autorizada se requiere iniciar sesión.

### V5.32
Gráficos de barras compactos. Encabezados ordenables en las tablas (excepto Acciones), orden por apellido para docentes y jerarquía para cargos. El ordenamiento es visual y no modifica Firestore.


### V5.33
En las estadisticas de dedicacion, Por extension sustituye a No corresponde. Incluye comparacion entre anios e informes PDF. No cambia los datos almacenados.

### V5.34
Orden numérico real de las columnas de tablas, incluidos promedios decimales; orden ascendente, descendente y original en gráficos de comparación anual. Sin cambios en datos ni Firebase.

## V5.35
Ordenamiento descendente, ascendente y original en cargos, títulos, dedicación, condición y situación laboral, en todos los ámbitos del informe. En las tortas se ordena la leyenda sin cambiar los segmentos ni sus colores. No modifica datos.

## V5.36
Corrección de catálogo: m67 conserva su ID y pasa a Derecho Procesal Constitucional. Se retira m66 (Derecho Procesal). No se modifica Firestore. Si existen asignaciones m66, se conservan en la base y se identifican en Auditoría para revisión; se excluyen de estadísticas y recuentos vigentes.
