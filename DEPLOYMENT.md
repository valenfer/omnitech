# Despliegue de Omnitech

## Clasificación

Omnitech es un sitio estático: el navegador carga `index.html`, CSS, JavaScript e imágenes locales. No hay proceso de backend que gestionar.

## Artefacto

El artefacto debe contener únicamente los archivos runtime del sitio y excluir `.git`, pruebas, secretos, bases de datos, logs y temporales.

## Destino HPUbuntu

Ruta candidata, pendiente de preflight remoto:

```text
/srv/webapps/omnitech/public
```

## Secuencia

1. Verificar el checkout y el commit exacto.
2. Probar localmente con servidor HTTP.
3. Generar allowlist y SHA-256 del artefacto.
4. Transferir desde ASUSCasa mediante `scp` a la sesión SSH abierta.
5. Verificar SHA remoto y miembros del artefacto.
6. Crear backup del document root si ya existe.
7. Extraer una release separada.
8. Preparar el bloque Caddy para `omnitech.akasia.es`.
9. Validar Caddy sin recargar.
10. Activar solo con autorización explícita.
11. Verificar HTTP, HTTPS, assets y una ruta 404.

La transferencia, instalación y publicación son estados diferentes y no deben confundirse.
