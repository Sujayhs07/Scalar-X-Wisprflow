# Multi-stage build for universal cross-platform compatibility (Linux, macOS Intel & Apple Silicon, Windows)
FROM node:20-alpine AS build
WORKDIR /app

# Optional build argument for SMS gateway key
ARG VITE_SMS_KEY=
ENV VITE_SMS_KEY=$VITE_SMS_KEY

# Cache dependencies layer
COPY package*.json ./
RUN npm install

# Copy application source and build production bundle
COPY . .
RUN npm run build

# Lightweight Nginx production server
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 3000

# Health check to verify web server readiness
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
