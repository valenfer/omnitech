# Omnitech

Web estática interactiva de OMNITECH, preparada para servirse desde un document root público.

## Estructura

- `index.html`: entrada HTML y contenido inicial.
- `omnitech.css`: estilos responsive y composición visual.
- `portal.js`: navegación hash, páginas dinámicas, estado local y comportamiento de interfaz.
- `catalogo.js`, `tarifas.js`, `expedientes.js`, `detalles-servicios.js`, `investigadores.js`, `noticias.js`: datos y módulos del portal.
- `*.webp` y `omnitech-logo.png`: recursos visuales locales.

## Ejecución local

Desde esta carpeta:

```sh
python -m http.server 8787 --bind 127.0.0.1
```

Después abrir `http://127.0.0.1:8787/`.

## Publicación prevista

Omnitech es estática y no requiere Node, PHP-FPM, Python de aplicación, systemd, base de datos ni variables privadas en producción.

Destino previsto en HPUbuntu, pendiente de confirmación mediante preflight remoto:

```text
/srv/webapps/omnitech/public
```

Dominio previsto:

```text
https://omnitech.akasia.es/
```

La configuración de Caddy y DNS se modificará únicamente con autorización explícita y después de validar el candidato.

## Verificación local

- La entrada HTML debe devolver HTTP 200.
- `omnitech.css`, `portal.js`, `omnitech-logo.png` y las imágenes principales deben devolver HTTP 200.
- Una ruta inexistente debe devolver HTTP 404.
- No se incluyen secretos, `.env`, bases de datos ni credenciales.
