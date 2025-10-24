# ============================================
# COMANDOS PARA DOCKERHUB
# ============================================

# 1. LOGIN EN DOCKERHUB
# ----------------------
docker login
# Usuario: dazaroaj@gmail.com
# Contraseña: 3123932567

# 2. CONSTRUIR IMÁGENES LOCALMENTE
# ---------------------------------
# Backend
docker build -t crud-backend ./backend

# Frontend
docker build -t crud-frontend ./frontend

# 3. CREAR TAGS PARA DOCKERHUB
# -----------------------------
# El formato es: docker tag imagen-local usuario-dockerhub/nombre-repositorio:tag

# Backend - última versión
docker tag crud-backend dazaroaj/crud-backend:latest

# Backend - versión específica
docker tag crud-backend dazaroaj/crud-backend:v1.0

# Frontend - última versión
docker tag crud-frontend dazaroaj/crud-frontend:latest

# Frontend - versión específica
docker tag crud-frontend dazaroaj/crud-frontend:v1.0

# 4. SUBIR (PUSH) IMÁGENES A DOCKERHUB
# -------------------------------------
# Backend
docker push dazaroaj/crud-backend:latest
docker push dazaroaj/crud-backend:v1.0

# Frontend
docker push dazaroaj/crud-frontend:latest
docker push dazaroaj/crud-frontend:v1.0

# 5. VERIFICAR IMÁGENES
# ---------------------
docker images | grep dazaroaj

# 6. DESCARGAR (PULL) IMÁGENES DESDE DOCKERHUB
# ---------------------------------------------
docker pull dazaroaj/crud-backend:latest
docker pull dazaroaj/crud-frontend:latest

# 7. LOGOUT DE DOCKERHUB
# ----------------------
docker logout

# ============================================
# COMANDOS EXTRAS ÚTILES
# ============================================

# Ver todas las imágenes locales
docker images

# Eliminar imagen local
docker rmi imagen:tag

# Ver información de una imagen
docker inspect imagen:tag

# Buscar repositorios en DockerHub
docker search dazaroaj

# ============================================
# PROCESO COMPLETO EN UN SOLO BLOQUE
# ============================================

# Paso 1: Login
docker login

# Paso 2: Construir con docker-compose (esto crea las imágenes)
docker-compose build

# Paso 3: Crear tags
docker tag crud-docker-app-backend dazaroaj/crud-backend:latest
docker tag crud-docker-app-backend dazaroaj/crud-backend:v1.0
docker tag crud-docker-app-frontend dazaroaj/crud-frontend:latest
docker tag crud-docker-app-frontend dazaroaj/crud-frontend:v1.0

# Paso 4: Subir a DockerHub
docker push dazaroaj/crud-backend:latest
docker push dazaroaj/crud-backend:v1.0
docker push dazaroaj/crud-frontend:latest
docker push dazaroaj/crud-frontend:v1.0

# ============================================
# USAR LAS IMÁGENES DE DOCKERHUB
# ============================================

# Para usar las imágenes desde DockerHub en lugar de construirlas,
# modifica el docker-compose.yml:

# backend:
#   image: dazaroaj/crud-backend:latest
#   # Comentar la sección build:
#   # build:
#   #   context: ./backend

# frontend:
#   image: dazaroaj/crud-frontend:latest
#   # Comentar la sección build:
#   # build:
#   #   context: ./frontend
