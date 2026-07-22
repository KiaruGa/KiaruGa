# === ЭТАП 1: Сборка фронтенда ===
FROM node:24-alpine AS builder

WORKDIR /app

# Копируем файлы конфигурации зависимостей
COPY package*.json ./

# Устанавливаем библиотеки
RUN npm install

# Копируем весь исходный код фронтенда
COPY . .

# Собираем проект в продакшен-версию (появится папка dist)
RUN npm run build

# === ЭТАП 2: Раздача статики через Nginx ===
FROM nginx:stable-alpine

# Копируем собранные статические файлы React из этапа builder в папку, откуда их читает Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Открываем 80-й стандартный порт для веб-сайтов
EXPOSE 80

# Запускаем Nginx на переднем плане
CMD ["nginx", "-g", "daemon off;"]