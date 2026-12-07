# Guía técnica y de publicación de Omnitech

Manual operativo autosuficiente para mantener y publicar Omnitech desde ASUSCasa hacia HPUbuntu.

## 1. Identidad del proyecto

- Proyecto local: `C:\proyectos\omnitech`
- Repositorio GitHub: `https://github.com/valenfer/omnitech.git`
- Rama principal: `main`
- Dominio público: `https://omnitech.akasia.es/`
- Servidor: `hpubuntu`
- IP LAN utilizada para `scp`: `192.168.1.138`
- Tipo de aplicación: sitio web estático cliente-side
- Runtime de producción: Caddy sirviendo archivos estáticos
- Base de datos: ninguna
- Servicio systemd propio: ninguno
- Backend Node/PHP/Python: ninguno

No se deben incluir en el repositorio ni en los artefactos contraseñas, frases de paso, claves privadas, cookies, tokens, `.env`, bases de datos ni configuración privada.

## 2. Estructura funcional

- `index.html`: entrada HTML y contenido inicial.
- `omnitech.css`: estilos, composición responsive y layout.
- `portal.js`: navegación por hash, páginas dinámicas, estado local y comportamiento de interfaz.
- `catalogo.js`: catálogo de productos y divisiones.
- `tarifas.js`: tarifas y formato de importes.
- `expedientes.js`: expedientes y datos narrativos.
- `detalles-servicios.js`: detalles extensos de servicios.
- `investigadores.js`: perfiles y datos del equipo.
- `noticias.js`: noticias y referencias.
- `omnitech-logo.png`: logo y favicon.
- `*.webp`: imágenes principales, ilustraciones y retratos.
- `README.md`: introducción y ejecución local.
- `DEPLOYMENT.md`: resumen del procedimiento de despliegue.
- Este archivo: guía completa de mantenimiento y publicación.

La aplicación usa `localStorage` del navegador para algunos datos locales del visitante. Ese estado no se almacena en HPUbuntu ni en GitHub.

## 3. Arquitectura de producción

La release activa se encuentra en:

```text
/srv/webapps/proyectos/omnitech/current
```

Las releases inmutables se almacenan en:

```text
/srv/webapps/proyectos/omnitech/releases/<commit-corto>
```

La release actualmente publicada durante la primera instalación fue:

```text
/srv/webapps/proyectos/omnitech/releases/e82ea7c
```

El enlace `current` apunta a la release activa. No se debe sobrescribir una release anterior.

Caddy sirve el dominio con un bloque equivalente a:

```caddy
omnitech.akasia.es {
        tls {
                key_type rsa2048
        }
        encode gzip
        root * /srv/webapps/proyectos/omnitech/current
        file_server
}
```

Caddy es un servicio compartido. No se debe reiniciar ni recargar sin autorización explícita y sin conservar un backup del Caddyfile.

## 4. Flujo completo para cualquier cambio

Cada cambio debe seguir estas fases:

1. Modificar el checkout local.
2. Probar localmente.
3. Revisar el diff.
4. Crear commit.
5. Hacer push a GitHub.
6. Verificar que el SHA local y remoto coinciden.
7. Generar un artefacto desde el commit exacto.
8. Calcular su SHA-256.
9. Transferirlo desde PowerShell en ASUSCasa mediante `scp`.
10. Verificar el SHA en HPUbuntu.
11. Instalarlo en una release nueva.
12. Actualizar `current` con rollback disponible.
13. Verificar HTTPS, assets y una ruta 404.

GitHub es control de versiones y respaldo. Un `git push` no despliega automáticamente HPUbuntu.

## 5. Trabajo local

Abrir una terminal en:

```text
C:\proyectos\omnitech
```

Comprobar el estado antes de editar:

```sh
git status --short --branch
git log -1 --format=%H
git remote -v
```

Si hay cambios locales que no forman parte del trabajo actual, detenerse y revisarlos. No sobrescribir trabajo ajeno.

### Servidor local

Iniciar una vista local:

```sh
python -m http.server 8787 --bind 127.0.0.1
```

Abrir:

```text
http://127.0.0.1:8787/
```

Detenerlo con `Ctrl+C` cuando termine la comprobación.

### Comprobaciones JavaScript y diff

```sh
node --check portal.js
node --check catalogo.js
node --check tarifas.js
node --check expedientes.js
node --check detalles-servicios.js
node --check investigadores.js
node --check noticias.js
git diff --check
```

### Comprobación HTTP local

La portada, recursos representativos y una ruta inexistente deben responder así:

```text
/                         200
/omnitech.css             200
/portal.js                200
/omnitech-logo.png        200
/helios.webp              200
/research-art/brain.webp  200
/no-existe                404
```

También se debe abrir la página en escritorio y móvil cuando el cambio afecte al layout. No se debe afirmar que la comprobación visual se ha hecho si solo se ha ejecutado `curl`.

## 6. Commit y GitHub

Después de comprobar el cambio:

```sh
git status --short
git diff --stat
git diff --check
git add <archivos-revisados>
git diff --cached --check
git commit -m "Describe el cambio de Omnitech"
git push origin main
git rev-parse HEAD
git ls-remote origin refs/heads/main
```

El valor de `git rev-parse HEAD` debe coincidir exactamente con el SHA devuelto por `git ls-remote`.

No usar `git add .` sin revisar antes el estado, porque podría incluir archivos temporales o no deseados.

## 7. Generación del artefacto

El artefacto debe generarse desde el commit verificado, no desde un árbol sucio:

```sh
mkdir -p C:/Users/valen/AppData/Local/hermes/cache/scratch/omnitech-release

git archive --format=tar.gz \
  --output=C:/Users/valen/AppData/Local/hermes/cache/scratch/omnitech-release/omnitech-<commit-corto>.tar.gz \
  <commit-completo>
```

Calcular el hash:

```sh
sha256sum C:/Users/valen/AppData/Local/hermes/cache/scratch/omnitech-release/omnitech-<commit-corto>.tar.gz
```

Verificar con Python si la herramienta `tar` de MSYS interpreta mal las rutas Windows:

```sh
python -c "import tarfile, pathlib; p=pathlib.Path(r'C:\\Users\\valen\\AppData\\Local\\hermes\\cache\\scratch\\omnitech-release\\omnitech-<commit-corto>.tar.gz'); t=tarfile.open(p, 'r:gz'); print(sum(m.isfile() for m in t.getmembers()))"
```

El artefacto no debe contener `.git`, `.env`, SQLite, WAL/SHM, logs ni datos privados.

## 8. Transferencia desde ASUSCasa

La transferencia se ejecuta en una PowerShell local de ASUSCasa, no dentro del prompt SSH de HPUbuntu:

```powershell
scp "C:\Users\valen\AppData\Local\hermes\cache\scratch\omnitech-release\omnitech-<commit-corto>.tar.gz" valenfer@192.168.1.138:/tmp/omnitech-<commit-corto>.tar.gz
```

No escribir ni enviar la frase de paso al chat. Introducirla únicamente en el prompt local de SSH cuando PowerShell la solicite.

## 9. Verificación remota previa

Usar la sesión SSH interactiva ya abierta en ASUSCasa. No abrir otra conexión automática desde Hermes.

Antes de cualquier cambio remoto:

```sh
hostname
```

Debe devolver exactamente:

```text
hpubuntu
```

Verificar el artefacto transferido:

```sh
sha256sum /tmp/omnitech-<commit-corto>.tar.gz
stat -c '%s bytes %U:%G %a %n' /tmp/omnitech-<commit-corto>.tar.gz
tar -tzf /tmp/omnitech-<commit-corto>.tar.gz | sed '/\/$/d' | wc -l
```

El SHA remoto debe coincidir con el SHA calculado en ASUSCasa.

## 10. Instalación de una release

Antes de instalar, indicar siempre:

```text
Equipo destino: HPUbuntu
Tipo de acción: cambio
```

Para una release nueva:

```sh
set -e

sudo mkdir -p /srv/webapps/proyectos/omnitech/releases/<commit-corto>
sudo tar -xzf /tmp/omnitech-<commit-corto>.tar.gz \
  -C /srv/webapps/proyectos/omnitech/releases/<commit-corto>

sudo chown -R root:root \
  /srv/webapps/proyectos/omnitech/releases/<commit-corto>
sudo find /srv/webapps/proyectos/omnitech/releases/<commit-corto> \
  -type d -exec chmod 755 {} \;
sudo find /srv/webapps/proyectos/omnitech/releases/<commit-corto> \
  -type f -exec chmod 644 {} \;

sudo ln -sfn \
  /srv/webapps/proyectos/omnitech/releases/<commit-corto> \
  /srv/webapps/proyectos/omnitech/current

sudo readlink -f /srv/webapps/proyectos/omnitech/current
sudo test -f /srv/webapps/proyectos/omnitech/current/index.html
```

No borrar la release anterior. Es el rollback inmediato.

## 11. Cambios de Caddy

Un cambio de HTML, CSS, JavaScript o imágenes no necesita modificar Caddy. Solo se modifica Caddy si cambia el dominio, el document root o la política de servicio.

Si el bloque ya existe, normalmente basta con cambiar `current` y verificar la web. No añadir bloques duplicados.

Si alguna vez hay que modificar Caddy:

```sh
BACKUP="/etc/caddy/Caddyfile.pre-omnitech-<commit-corto>-$(date -u +%Y%m%dT%H%M%SZ).bak"
sudo cp -p /etc/caddy/Caddyfile "$BACKUP"
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
systemctl is-active caddy
systemctl is-enabled caddy
```

Nunca usar `caddy fmt` sobre producción sin revisar el diff, porque puede reformatear todo el archivo y dificultar el rollback.

## 12. Verificación pública después de actualizar

```sh
curl -fsS -o /tmp/omnitech-index.html \
  -w 'HTTP %{http_code} | %{content_type} | %{size_download} bytes\n' \
  https://omnitech.akasia.es/

grep -E '<title>OMNITECH|omnitech\.css|portal\.js' \
  /tmp/omnitech-index.html

curl -fsS -o /dev/null \
  -w 'HTTP %{http_code} | %{content_type} | %{size_download} bytes\n' \
  https://omnitech.akasia.es/omnitech.css

curl -fsS -o /dev/null \
  -w 'HTTP %{http_code} | %{content_type} | %{size_download} bytes\n' \
  https://omnitech.akasia.es/portal.js

curl -fsS -o /dev/null \
  -w 'HTTP %{http_code} | %{content_type} | %{size_download} bytes\n' \
  https://omnitech.akasia.es/omnitech-logo.png

curl -fsS -o /dev/null \
  -w 'HTTP %{http_code} | %{content_type} | %{size_download} bytes\n' \
  https://omnitech.akasia.es/helios.webp

curl -sS -o /dev/null \
  -w 'HTTP %{http_code} | %{content_type} | %{size_download} bytes\n' \
  https://omnitech.akasia.es/ruta-no-existente
```

Criterios mínimos:

- portada: `200`;
- HTML con el título y referencias esperadas;
- CSS: `200` y `text/css`;
- JavaScript: `200` y `text/javascript`;
- PNG: `200` y `image/png`;
- WebP: `200` y `image/webp`;
- ruta inexistente: `404`.

## 13. Rollback

Si una nueva release falla, no sobrescribirla ni borrarla inmediatamente. Volver a apuntar `current` a la release anterior conocida:

```sh
sudo ln -sfn \
  /srv/webapps/proyectos/omnitech/releases/<release-anterior> \
  /srv/webapps/proyectos/omnitech/current
sudo readlink -f /srv/webapps/proyectos/omnitech/current
```

Como Omnitech es estática, normalmente no hace falta reiniciar ningún servicio. Si se modificó Caddy, restaurar el backup exacto, validar y recargar solo con autorización.

## 14. Estados que deben comunicarse por separado

Nunca decir solo «ya está desplegado». Informar por separado:

- cambios locales realizados;
- pruebas locales pasadas;
- commit creado;
- push a GitHub realizado;
- SHA local/remoto coincidente;
- artefacto creado;
- SHA del artefacto;
- transferencia realizada;
- release instalada;
- `current` actualizado;
- Caddy modificado o no;
- HTTPS verificado;
- assets verificados;
- rollback disponible;
- verificación visual móvil realizada o pendiente.

## 15. Cómo solicitar una actualización a AIDA

Basta con describir el cambio. Ejemplos:

> Cambia el texto de la portada y publícalo en Omnitech.

> Añade una nueva tarjeta al catálogo con este título, descripción y condiciones. Primero pruébala localmente y después publícala.

> Mejora el menú móvil de Omnitech. No publiques todavía; quiero revisar primero la versión local.

AIDA debe modificar el proyecto local, verificarlo, sincronizar GitHub y, si se solicita publicación, preparar el artefacto y guiar la transferencia mediante la SSH abierta de ASUSCasa.

No enviar secretos, credenciales, cookies, tokens, claves privadas ni frases de paso por Telegram.
