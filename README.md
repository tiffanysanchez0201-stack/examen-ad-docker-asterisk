# Examen AD - Aplicación Distribuida con Docker y Asterisk

## Descripción
Aplicación distribuida desacoplada para la gestión de países, compuesta por una API REST en Node.js, una base de datos MySQL y una central telefónica Asterisk, todo orquestado con Docker Compose. La vista (frontend) corre directamente en la máquina anfitriona (host).

## Arquitectura
- Capa de presentación: Interfaz web en HTML/JS (en el host).
- Capa lógica: API REST en Node.js (contenedor backend).
- Capa de datos: Base de datos MySQL 8 (contenedor db).
- Servicio de telefonía: Asterisk (contenedor asterisk).

## Requisitos previos
- Docker y Docker Compose instalados.
- Git instalado.
- Máquina virtual con Ubuntu (o cualquier sistema con Docker).
- MicroSIP (para Windows) y Zoiper o Linphone (para el celular).

## Pasos para levantar el proyecto desde cero

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tiffanysanchez0201-stack/examen-ad-docker-asterisk.git
   cd examen-ad-docker-asterisk
   ```

3. Crear el archivo .env a partir del ejemplo:
   ```bash
   cp .env.example .env
   Edita el archivo .env con tus credenciales y la IP de tu máquina virtual (por ejemplo, HOST_IP=192.168.1.100).
   ```

5. Levantar los contenedores:
   ```bash
   docker compose up --build -d
   ```

6. Verificar que los tres contenedores estén corriendo:
   ```bash
   docker compose ps
   ```

7. Probar la API (opcional):
   ```bash
   curl http://localhost:3000/api/pais
   ```

## Configuración de los Softphones

### MicroSIP (Máquina real - Windows)
- Servidor SIP: <IP_DE_TU_MAQUINA_VIRTUAL>
- Usuario: 1001
- Contraseña: pass1001
- Puerto: 5060 (UDP)
- Dominio: <IP_DE_TU_MAQUINA_VIRTUAL>

### Zoiper / Linphone (Celular)
- Host / Servidor: <IP_DE_TU_MAQUINA_VIRTUAL>
- Usuario: 2001
- Contraseña: pass2001
- Puerto: 5060 (UDP)
- Transporte: UDP

## Estructura del proyecto
```bash
examen-ad/
├── compose.yaml
├── .env.example
├── README.md
├── backend/      (código y Dockerfile)
├── db/           (script de creación del esquema)
├── asterisk/     (Dockerfile y archivos .conf)
└── frontend/     (vista que corre en el host)
```


## Pruebas de funcionamiento
- CRUD: La vista en el host permite listar, crear, editar y eliminar países.
- Fallos parciales: Si se detiene el contenedor db (docker compose stop db), la API devuelve un error 503 y la vista muestra un aviso. Al reiniciarlo (docker compose start db), el sistema se recupera automáticamente.
- Telefonía: MicroSIP y Zoiper se registran en Asterisk y pueden realizar llamadas bidireccionales con audio.
