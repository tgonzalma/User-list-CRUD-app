# Users CRUD App

Aplicación CRUD de usuarios construida con **Vanilla JavaScript** y **Vite**, sin ningún framework. Demuestra el manejo de arquitectura modular, patrones de diseño y comunicación con una API REST simulada.

## Tecnologías

- Vanilla JavaScript (ES Modules)
- Vite (bundler / dev server)
- JSON Server (API REST mock)
- CSS puro

## Características

- Listado de usuarios con paginación
- Crear nuevo usuario mediante modal
- Editar usuario existente
- Eliminar usuario
- Navegación entre páginas (Next / Prev)

## Arquitectura

El proyecto sigue una estructura modular organizada por responsabilidades:

```
src/users/
├── model/          → Clase User (entidad de dominio)
├── mappers/        → Transforma datos de la API al modelo interno
├── store/          → Estado global de la app (patrón Store)
├── use-cases/      → Lógica de negocio (fetch, create, update, delete)
└── presentation/   → Componentes de UI (tabla, modal, botones)
```

### Patrones aplicados

- **Store pattern**: estado centralizado con métodos para modificarlo
- **Use cases**: cada operación CRUD está aislada en su propio archivo
- **Mapper pattern**: desacopla el modelo interno de la respuesta de la API
- **Componentes funcionales**: cada pieza de UI es una función pura que recibe un elemento DOM

## Instalación y uso

### 1. Clonar el repositorio

```bash
git clone <url-del-repo>
cd 08-crud-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiar el template y ajustar si es necesario:

```bash
cp .env.template .env
```

El archivo `.env` debe contener:

```
VITE_BASE_URL=http://localhost:3001
```

### 4. Levantar el servidor JSON (API mock)

```bash
npm run server
```

### 5. Levantar la aplicación

En otra terminal:

```bash
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173) en el navegador.

## Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con Vite |
| `npm run build` | Genera el build de producción |
| `npm run preview` | Previsualiza el build de producción |
| `npm run server` | Inicia el servidor JSON en el puerto 3001 |
