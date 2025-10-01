# Multi-stage Dockerfile for Vite React app
# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY . ./
RUN npm install --legacy-peer-deps --silent
RUN npm run build

# Production stage
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Copy custom nginx config to handle SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
