FROM node:20-alpine AS build
WORKDIR /app
ARG VITE_SMS_KEY=
ENV VITE_SMS_KEY=$VITE_SMS_KEY
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 3000
