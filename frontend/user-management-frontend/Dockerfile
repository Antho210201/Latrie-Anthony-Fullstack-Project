# Première étape: On construit l'application Angular
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --prod

# Seconde étape: On sert les fichiers Angular via Nginx
FROM nginx:1.27-alpine
COPY --from=builder /app/dist/user-management-frontend/browser /usr/share/nginx/html
EXPOSE 80
CMD [ "nginx", "-g", "daemon off;" ]