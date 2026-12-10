# Aplicación de Notas

## Descripción general

Esta aplicación permite gestionar notas y organizarlas mediante etiquetas, ofreciendo las funcionalidades necesarias para su creación, edición, eliminación, archivado y clasificación.

El proyecto implementa las funcionalidades correspondientes a dos etapas de desarrollo e incorpora una arquitectura **Single Page Application (SPA)**, compuesta por un frontend independiente y un backend que expone una API REST.

### Funcionalidades principales

- Crear, editar y eliminar notas.
- Archivar y desarchivar notas.
- Consultar notas activas y archivadas.
- Crear, editar y eliminar etiquetas.
- Asociar etiquetas a notas y eliminarlas de ellas.
- Filtrar notas según las etiquetas asociadas.
- Combinar filtros por etiqueta y estado de la nota.

### Tecnologías principales

| Componente | Tecnología |
| ---------- | ---------- |
| Frontend | Vue.js + TypeScript |
| Backend | NestJS |
| Base de datos | PostgreSQL |
| ORM | Prisma |

La persistencia de datos se implementa mediante PostgreSQL y Prisma ORM. No se utilizan mecanismos de almacenamiento en memoria ni datos simulados (*mocks*).

---

## Estructura del proyecto

```text
.
├── backend
│   ├── src
│   ├── prisma
│   └── package.json
│
├── frontend
│   ├── src
│   └── package.json
│
└── README.md
```

---

## Arquitectura

### Frontend

Desarrollado como una aplicación SPA utilizando las siguientes tecnologías:

- **Vue 3:** framework para la construcción de interfaces de usuario.
- **TypeScript:** lenguaje de programación que incorpora tipado estático y facilita el desarrollo y mantenimiento del código.
- **Vue Router:** gestión de navegación y rutas.
- **Vite:** herramienta de desarrollo y compilación.
- **Axios:** comunicación HTTP con el backend.

El frontend es una aplicación independiente que consume los servicios del backend a través de endpoints REST.

### Backend

Desarrollado con NestJS, siguiendo una arquitectura en capas que separa las responsabilidades de la aplicación:

- **Controllers:** reciben y gestionan las solicitudes HTTP.
- **Services:** implementan la lógica de aplicación.
- **Repositories:** encapsulan el acceso y la persistencia de datos.
- **Domain Entities:** representan los conceptos y entidades principales del dominio.

El backend expone una API REST que permite al frontend acceder a las funcionalidades de la aplicación.

### Base de datos

La persistencia se implementa mediante:

- **PostgreSQL 17:** sistema de gestión de bases de datos relacional.
- **Prisma ORM:** herramienta de acceso a datos y gestión del esquema de base de datos.

La creación y evolución del esquema se gestionan mediante migraciones de Prisma.

---

## Stack tecnológico

### Backend

| Tecnología | Versión |
| ---------- | ------- |
| Node.js | 22 |
| NestJS | 11.0.1 |
| Prisma | 6.19.3 |
| @prisma/client | 6.19.3 |

### Frontend

| Tecnología | Versión |
| ---------- | ------- |
| Node.js | 22 |
| Vue | 3.5.13 |
| TypeScript | 5.8.3 |
| Vue Router | 4.5.1 |
| Vite | 6.3.3 |
| Axios | 1.9.0 |

### Base de datos

| Tecnología | Versión |
| ---------- | ------- |
| PostgreSQL | 17 |

---

## Despliegue

La aplicación se encuentra desplegada utilizando servicios de infraestructura en la nube:

| Componente | Plataforma | Tecnología |
| ---------- | ---------- | ---------- |
| Frontend | Vercel | Vue.js |
| Backend | Render | NestJS |
| Base de datos | Neon | PostgreSQL |

Los servicios de backend y base de datos tienen acceso restringido y no se encuentran disponibles para usuarios externos.

---

## Funcionalidades implementadas

### Gestión de notas

- Creación de notas.
- Edición de notas existentes.
- Eliminación de notas.

### Gestión de estados

- Archivado de notas.
- Desarchivado de notas.

### Listado de notas

- Visualización de notas activas.
- Visualización de notas archivadas.

### Gestión de etiquetas

- Creación de etiquetas.
- Edición de etiquetas existentes.
- Eliminación de etiquetas.

### Asociación entre notas y etiquetas

- Asociación de una o varias etiquetas a una nota.
- Eliminación de etiquetas asociadas a una nota.

### Filtrado

- Filtrado de notas por etiqueta.
- Combinación del filtro por etiqueta con el estado de la nota (activa o archivada).

---

## Autenticación

La aplicación no implementa mecanismos de autenticación. No es necesario iniciar sesión para acceder a sus funcionalidades.

---

## Consideraciones adicionales

- El frontend y el backend se encuentran desacoplados y se comunican mediante una API REST.
- La información se almacena de forma persistente en PostgreSQL.
- La gestión del acceso a datos y de las migraciones se realiza mediante Prisma ORM.
- La solución contempla las funcionalidades de gestión de notas y etiquetas, incluyendo su asociación y los mecanismos de filtrado correspondientes.

---

## Disponibilidad

El código fuente del proyecto se encuentra disponible públicamente en este repositorio.

La infraestructura desplegada se utiliza para alojar la instancia de la aplicación, pero el acceso a los servicios de backend y base de datos está restringido al autor del proyecto. Por este motivo, la aplicación no se encuentra disponible para su utilización por parte de terceros.
