# 🚀 Portfolio Fullstack Application

Современное fullstack-приложение для демонстрации портфолио проектов. Проект построен на микросервисной архитектуре и объединяет интерфейс на React, REST API на Go и базу данных PostgreSQL.

<p align="center">
  <img alt="Go" src="https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white">
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white">
  <img alt="Nginx" src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white">
</p>

## ✨ Возможности

- Просмотр проектов портфолио и их технологических тегов.
- Поиск проектов по названию и фильтрация по технологиям.
- Переключение светлой и тёмной темы.
- REST API для получения и добавления проектов.
- Хранение проектов в PostgreSQL.
- Контейнеризация сервисов с помощью Docker Compose.

## 🛠 Технологический стек

| Часть | Технологии |
| --- | --- |
| Frontend | React, JavaScript, HTML, CSS, Vite |
| Backend | Go, `net/http`, JSON, `pgx/v5` |
| Database | PostgreSQL |
| Web server | Nginx |
| Infrastructure | Docker, Docker Compose |

## 🏗 Архитектура

Приложение состоит из трёх сервисов, описанных в `docker-compose.yml`:

1. **Frontend** — React-приложение, собранное Vite и обслуживаемое Nginx.
2. **Backend** — Go REST API на порту `8080`; endpoint проектов: `/api/projects`.
3. **Database** — PostgreSQL для хранения данных проектов; данные сохраняются в Docker volume `pgdata`.

Сервисы взаимодействуют внутри Docker-сети `portfolio_network`. Интерфейс получает список проектов через API, а backend хранит и возвращает данные PostgreSQL.

## 📁 Структура репозитория

```text
.
├── business-card/       # React frontend и конфигурация Nginx
├── my-go-backend/       # Go REST API
├── docker-compose.yml   # Сервисы и сеть Docker Compose
└── README.md
```

## 🔌 API

Базовый endpoint: `/api/projects`.

- `GET /api/projects` — получить список проектов.
- `POST /api/projects` — добавить проект. Тело запроса в JSON:

```json
{
  "title": "Project title",
  "description": "Project description",
  "tags": ["Go", "PostgreSQL"],
  "link": "https://example.com"
}
```

## 👤 Автор

[KiaruGa](https://github.com/KiaruGa)
