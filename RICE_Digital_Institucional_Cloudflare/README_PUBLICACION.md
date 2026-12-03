# RICE Digital 2026 — Liceo República de Italia

Aplicación web instalable (PWA) para buscar en el RICE 2026. Los resultados abren el PDF oficial en la página física correspondiente.

## Estructura obligatoria del repositorio

Sube el **contenido completo** de esta carpeta en la raíz del repositorio:

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `assets/` (todos los iconos y logos)
- `documentos/RICE_2026_original.pdf`

No cambies los nombres ni muevas los archivos. El PDF debe quedar exactamente en `documentos/RICE_2026_original.pdf`.

## Configuración correcta de Cloudflare Pages

Si conectas GitHub:

1. Workers & Pages → Create application → Pages → Connect to Git.
2. Framework preset: **None**.
3. Build command: **dejar vacío**.
4. Build output directory: **`.`** (punto), porque `index.html` está en la raíz del repositorio.
5. Root directory: dejar vacío / `/` (raíz del repositorio).
6. Guardar y desplegar.

La dirección debe abrir directamente la portada de RICE Digital por HTTPS. No uses una URL de vista previa de GitHub ni un enlace a un archivo del repositorio. Usa el dominio `*.pages.dev` que entrega Cloudflare.

## Instalación

- Android: abrir la URL `https://...pages.dev/` en Chrome → menú ⋮ → Instalar aplicación / Agregar a pantalla principal.
- iPhone: abrir la URL en Safari → Compartir → Agregar a pantalla de inicio.
- Windows: abrir en Chrome o Edge → icono Instalar en la barra de direcciones o menú del navegador.

## Si aparece “No se puede acceder a este sitio” al abrir la app instalada

Esto normalmente ocurre si se instaló desde una URL temporal/incorrecta o si la publicación no tiene `index.html` en la raíz. Comprueba primero que la URL pública de Cloudflare abre en una pestaña normal. Si no abre, corrige la configuración de Pages y vuelve a desplegar. Si la URL sí abre:

1. Desinstala la aplicación anterior del dispositivo.
2. En Chrome, abre la URL publicada y entra a `chrome://apps` si corresponde; borra datos del sitio desde la configuración del sitio si persiste una versión antigua.
3. Recarga la URL y vuelve a instalar desde el dominio estable `*.pages.dev`.

## Actualización de iconos y caché

El escudo de la cabecera está en `assets/logo.png` (círculo completo, fondo transparente). El ícono de aplicación es el libro RICE. El manifiesto incluye íconos `any` y `maskable`. El service worker usa caché v4 y no intenta descargar el PDF de 5,7 MB durante la instalación; lo guarda solo cuando se consulta, para evitar que un fallo del PDF bloquee la instalación.

## Alcance

El buscador localiza coincidencias textuales. No determina por sí solo responsabilidades ni sanciones; el RICE oficial y los equipos responsables siguen siendo la referencia institucional.
