# Nombre del Proyecto

Desarrollo completo de la actividad #7 de la materia Aplicaciones Moviles, Proyecto: Eventos academicos.

## Tecnologías Utilizadas

- Node.js
- Express.js
- JavaScript
- npm

## Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js (versión v24.13.0 )
- npm

Verifica las versiones:

```bash
node -v
npm -v
```

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/AplicacionesMovilesUTM/eventos_academicos.git
```

Ingresa al directorio:

```bash
cd eventos_academicos
```

Instala las dependencias:

```bash
npm install
```

## Ejecución

```bash
npm run start
```

## 🌐 API

### Rutas de prueba

```http
GET  http://localhost:3000

### Listar todos los eventos
GET  http://localhost:3000/api/eventos

### Obtener un evento por id
GET  http://localhost:3000/api/eventos/2

### Crear un evento
POST  http://localhost:3000/api/eventos


### Actualizar un evento
PUT  http://localhost:3000/api/eventos/3

### Eliminar un evento
DELETE  http://localhost:3000/api/eventos/1

```

### Documentación Swagger

La documentación interactiva está disponible en:

- http://localhost:3000/api-docs
- http://localhost:3000/api-docs.json

## Variables de Entorno

se me paso el crear el git.ignore pero para efectos de la terea cumple con proposito.
