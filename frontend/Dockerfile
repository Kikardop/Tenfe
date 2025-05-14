# ./frontend/Dockerfile

FROM node:18-alpine

WORKDIR /app

# 1) Instalamos dependencias
COPY package.json package-lock.json ./
RUN npm ci

# 2) Copiamos resto del código
COPY . .

# 3) Exponemos el puerto que usará Next.js
EXPOSE 3000

# 4) Arrancamos el dev-server de Next en todas las interfaces
CMD ["npm", "run", "dev", "--", "-p", "3000", "-H", "0.0.0.0"]
