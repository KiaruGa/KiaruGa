\# 🚀 Portfolio Fullstack Application



Современное Fullstack-приложение для демонстрации портфолио проектов. Проект построен на микросервисной архитектуре, полностью контейнеризован с помощью \*\*Docker\*\* и запускается одной командой.



!\[Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge\&logo=go\&logoColor=white)

!\[React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)

!\[PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge\&logo=postgresql\&logoColor=white)

!\[Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge\&logo=docker\&logoColor=white)

!\[Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge\&logo=nginx\&logoColor=white)



\---



\## 🛠 Технологический стек



\* \*\*Frontend:\*\* React, JavaScript, HTML5, CSS3, Vite

\* \*\*Backend:\*\* Go (Golang), REST API (`net/http`, `encoding/json`), CORS Handling

\* \*\*Database:\*\* PostgreSQL (драйвер `pgx/v5`, работа с JSON \& `TEXT\[]`)

\* \*\*DevOps \& Infrastructure:\*\* Docker (Multi-stage builds), Docker Compose, Nginx, `.env` конфигурации



\---



\## 🏗 Архитектура системы



Приложение состояит из трех независимых изолированных контейнеров:



1\. \*\*Frontend (`portfolio\_frontend`)\*\*: Собранное React-приложение, раздаваемое через веб-сервер \*\*Nginx\*\* на порту `80`.

2\. \*\*Backend (`portfolio\_backend`)\*\*: REST API на \*\*Go\*\*, скомпилированное в минималистичный образ Alpine Linux, работает на порту `8080`.

3\. \*\*Database (`portfolio\_postgres`)\*\*: СУБД \*\*PostgreSQL 16\*\*, сохраняющая данные через Docker Volume (`pgdata`).



\---



\## 🚀 Быстрый запуск (Quick Start)



\### Предварительные требования

На вашем компьютере должен быть установлен \[Docker Desktop](https://www.docker.com/products/docker-desktop/).



\### Инструкция по установке



1\. \*\*Клонируйте репозиторий:\*\*

&#x20;  ```bash

&#x20;  git clone \[https://github.com/KiaruGa/KiaruGa.git](https://github.com/KiaruGa/KiaruGa.git)

&#x20;  cd KiaruGa

