# Etapa 1: Desarrollo
FROM node:18-alpine AS builder
WORKDIR /app

# Copia los archivos necesarios
COPY frontend/package.json frontend/package-lock.json ./
RUN npm install

# Copia todo el proyecto
COPY frontend/ .

# Exponer el puerto 3000 (puerto por defecto de Next.js)
EXPOSE 3000

# Comando para iniciar Next.js en modo de desarrollo
CMD ["npm", "run"]