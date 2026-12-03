# RICE Digital · Liceo República de Italia

Aplicación web instalable (PWA) para consultar por palabras clave el documento RICE 2026. Cada resultado permite abrir el PDF original en su página física exacta.

## Publicar en GitHub + Cloudflare Pages
1. Descomprime este paquete.
2. Crea un repositorio en GitHub y sube **todo el contenido de esta carpeta** (index.html, manifest.webmanifest, sw.js, assets/ y documentos/). No subas solamente el HTML.
3. En Cloudflare: Workers & Pages → Create → Pages → Connect to Git.
4. Selecciona el repositorio. En configuración de build usa Framework preset: None; Build command: vacío; Build output directory: `/` (o `.` si la interfaz lo solicita).
5. Guarda y despliega. La aplicación quedará disponible bajo una URL HTTPS de Cloudflare Pages.
6. Abre esa URL desde Chrome/Edge o el navegador del teléfono. En móvil, usa “Agregar a pantalla de inicio” / “Instalar aplicación”.

## Importante
- Para que funcione la instalación PWA y el acceso al PDF, conserva la estructura de carpetas y nombres.
- El visor abre el PDF en la página física indicada por el resultado.
- El buscador recupera coincidencias textuales; no interpreta jurídicamente los casos ni decide sanciones. El RICE oficial y los equipos responsables siguen siendo la referencia.
- El primer acceso requiere conexión para cargar y guardar el documento; después el service worker deja disponibles los archivos en caché.

## Icono de la aplicación
El manifiesto usa `assets/rice-app-icon-192.png` y `assets/rice-app-icon-512.png`; también se incluye `assets/apple-touch-icon.png` para iPhone. El escudo institucional independiente (`assets/logo.png`) se conserva para la cabecera de la aplicación.
