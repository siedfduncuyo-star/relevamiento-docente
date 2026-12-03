# Relevamiento Docente · Facultad de Derecho UNCUYO

Aplicación estática para auditar docentes, cargos y cátedras del Plan 2017.

## Publicar en GitHub Pages

1. Crear un repositorio **privado** denominado `relevamiento-docente` (recomendado para el desarrollo).
2. Subir únicamente `index.html`, `style.css`, `app.js`, `materias.js` y opcionalmente `README.md` (todos incluidos en este ZIP). No subir el archivo JSON de datos personales.
3. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**. Comprobar las políticas de visibilidad de Pages de la cuenta: los sitios Pages pueden quedar accesibles públicamente, incluso cuando el código se encuentra en un repositorio privado.
4. Abrir la URL que indique Pages. Para uso sin instalar nada, la app también puede abrirse desde `index.html` en un navegador (salvo restricciones locales específicas).
5. En **Importar datos**, elegir `relevamiento-docente-datos-privados.json` descargado **por separado**.

## Uso

- **Cátedras:** todas las materias y horas del listado proporcionado, agrupadas en años 1 a 5 y optativas de años 3, 4 y 5. Agregar o editar docentes asignados, cargo y turno. El cargo queda sin validar hasta revisión.
- **Docentes:** alta, edición y eliminación de personas. Los títulos disponibles son Téc., Lic., Abog., Prof., Esp., Mgter., Dra., Dr.
- **Auditoría:** asignaciones no verificadas, materias sin integrantes y denominaciones de SICDo no conciliadas con el Plan 2017.
- **Informe general:** resumen, tabla de cargos por categoría, títulos, desglose por año y listado completo de materias. **Exportar informe PDF** abre el diálogo de impresión: seleccionar **Guardar como PDF**. La salida impresa está optimizada para A4.
- **Respaldo JSON:** guardar una copia local de todos los cambios. Los datos se almacenan en `localStorage` del navegador, **no** en GitHub ni en un servidor. No existe sincronización entre dispositivos: para llevar cambios de una computadora a otra hay que exportar e importar el JSON.

## Importante sobre las fuentes

El PDF SICDo 03/12/2026 declara 165 docentes y 276 asignaciones, pero no incluye títulos ni cargos. La importación generada recupera **165 docentes, 269 menciones de asignación (237 vinculadas y 32 sin equivalencia segura)**, mientras que el reporte declara 276 asignaciones; queda una diferencia de **7 asignaciones** por revisar en la fuente original. Es una **extracción parcial automatizada**: no se debe confundir con un padrón auditado, especialmente en nombres divididos en líneas o asignaturas con títulos diferentes. Las asignaciones sin equivalencia segura se separan para revisión. El DOCX `Cátedras base cargos.docx` contiene cargos y títulos, pero con estructuras diferentes y datos potencialmente desactualizados; por prudencia **no se asignaron automáticamente** cargos desde allí. Se recomienda cruzar ambos documentos manualmente antes de dar por validado el informe.

## Seguridad y producción

**No publicar datos personales en GitHub Pages.** El JSON privado contiene nombres y correos y debe conservarse fuera del repositorio y compartirse solo por canales institucionalmente autorizados. Esta primera versión es una herramienta de trabajo individual, no un sistema multiusuario. Si se requiere edición compartida, autenticación, trazabilidad y almacenamiento centralizado, es necesario un backend con base de datos, usuarios y permisos; GitHub Pages por sí solo no lo ofrece.
