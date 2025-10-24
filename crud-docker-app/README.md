# 📝 Aplicación CRUD con React + Python + Docker

Aplicación web completa de gestión de tareas (CRUD) construida con:
- **Frontend**: React 18
- **Backend**: Python Flask
- **Base de datos**: PostgreSQL 15
- **Containerización**: Docker & Docker Compose

## 📋 Requisitos previos

- Docker Desktop instalado
- Docker Compose instalado
- Puertos 3000, 5000 y 5432 disponibles

## 🚀 Inicio rápido

### 1. Clonar o copiar el proyecto
```bash
cd C:\Users\pinnc
```

### 2. Construir y levantar los contenedores
```bash
docker-compose up --build
```

### 3. Acceder a la aplicación
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## 🛠️ Comandos útiles

### Levantar servicios
```bash
# En primer plano
docker-compose up

# En segundo plano (detached)
docker-compose up -d

# Reconstruir imágenes
docker-compose up --build
```

### Detener servicios
```bash
# Detener contenedores
docker-compose stop

# Detener y eliminar contenedores
docker-compose down

# Eliminar contenedores, volúmenes y redes
docker-compose down -v
```

### Ver logs
```bash
# Todos los servicios
docker-compose logs

# Servicio específico
docker-compose logs backend
docker-compose logs frontend
docker-compose logs db

# Seguir logs en tiempo real
docker-compose logs -f
```

### Listar contenedores
```bash
docker-compose ps
```

## 🐋 Subir imágenes a DockerHub

### 1. Login en DockerHub
```bash
docker login
# Usuario: dazaroaj@gmail.com
# Contraseña: 3123932567
```

### 2. Crear tags para las imágenes
```bash
# Backend
docker tag crud-docker-app-backend:latest dazaroaj/crud-backend:latest
docker tag crud-docker-app-backend:latest dazaroaj/crud-backend:v1.0

# Frontend
docker tag crud-docker-app-frontend:latest dazaroaj/crud-frontend:latest
docker tag crud-docker-app-frontend:latest dazaroaj/crud-frontend:v1.0
```

### 3. Subir imágenes
```bash
# Backend
docker push dazaroaj/crud-backend:latest
docker push dazaroaj/crud-backend:v1.0

# Frontend
docker push dazaroaj/crud-frontend:latest
docker push dazaroaj/crud-frontend:v1.0
```

### 4. Verificar en DockerHub
Visita: https://hub.docker.com/u/dazaroaj

## 📁 Estructura del proyecto

```
crud-docker-app/
├── backend/
│   ├── app.py              # API Flask
│   ├── requirements.txt    # Dependencias Python
│   ├── Dockerfile          # Imagen Docker backend
│   └── .dockerignore
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js          # Componente principal
│   │   ├── App.css         # Estilos
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── Dockerfile          # Imagen Docker frontend
│   ├── nginx.conf          # Configuración Nginx
│   ├── .env                # Variables de entorno
│   └── .dockerignore
├── docker-compose.yml      # Orquestación de servicios
└── README.md
```

## 🔌 Endpoints API

### Tasks (Tareas)
- `GET /api/tasks` - Listar todas las tareas
- `GET /api/tasks/:id` - Obtener una tarea específica
- `POST /api/tasks` - Crear nueva tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

### Health Check
- `GET /health` - Verificar estado de la API

## 🗄️ Base de datos

### Conexión directa a PostgreSQL
```bash
docker exec -it crud_postgres psql -U postgres -d crud_db
```

### Estructura de la tabla tasks
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Variables de entorno

### Backend (.env)
```
DB_HOST=db
DB_NAME=crud_db
DB_USER=postgres
DB_PASSWORD=postgres123
DB_PORT=5432
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎨 Características

✅ CRUD completo de tareas
✅ Interfaz moderna y responsive
✅ Validación de formularios
✅ Confirmación de eliminación
✅ Marcar tareas como completadas
✅ Persistencia de datos en PostgreSQL
✅ Manejo de errores
✅ Loading states
✅ Docker multi-stage builds
✅ Health checks
✅ Hot reload en desarrollo

## 🐛 Troubleshooting

### Puerto en uso
```bash
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :5432

# Matar proceso
taskkill /PID <PID> /F
```

### Recrear volúmenes
```bash
docker-compose down -v
docker volume prune
docker-compose up --build
```

### Ver logs de error
```bash
docker-compose logs backend
docker-compose logs frontend
```

## 📝 Notas

- La base de datos se inicializa automáticamente al arrancar
- Los datos persisten en un volumen Docker
- El frontend usa Nginx para servir archivos estáticos
- Hot reload habilitado en desarrollo

## 👨‍💻 Autor

**Taller de Docker**
- Usuario DockerHub: dazaroaj@gmail.com

## 📄 Licencia

Este proyecto es de código abierto para fines educativos.
