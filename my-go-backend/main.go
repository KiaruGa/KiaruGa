package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os" // Добавляем этот пакет для чтения переменных окружения

	_ "github.com/jackc/pgx/v5/stdlib" // Инициализируем pgx драйвер
	"github.com/joho/godotenv"         // Подключаем установленную библиотеку
	"github.com/lib/pq"                // Нужен для корректной работы с массивами (tags TEXT[])
)

type Project struct {
	ID          int      `json:"id"`
	Title       string   `json:"title"`
	Description string   `json:"description"`
	Tags        []string `json:"tags"`
	Link        string   `json:"link"`
}

// Глобальная переменная для хранения пула подключений к базе данных
var db *sql.DB

// migrateProjects creates the storage and imports the projects that were
// originally hard-coded in the frontend. It is safe to run on every start.
func migrateProjects() error {
	_, err := db.Exec(`
		CREATE TABLE IF NOT EXISTS projects (
			id BIGSERIAL PRIMARY KEY,
			title TEXT NOT NULL UNIQUE,
			description TEXT NOT NULL,
			tags TEXT[] NOT NULL DEFAULT '{}',
			link TEXT NOT NULL DEFAULT ''
		)
	`)
	if err != nil {
		return fmt.Errorf("create projects table: %w", err)
	}

	seedProjects := []Project{
		{
			Title:       "Task Tracker API",
			Description: "Высоконагруженный бэкенд на Go для управления задачами. Чистая архитектура, JWT-авторизация и PostgreSQL.",
			Tags:        []string{"Go", "PostgreSQL", "Docker"},
			Link:        "#",
		},
		{
			Title:       "Weather Dashboard",
			Description: "Фронтенд-приложение на React, отображающее прогноз погоды в реальном времени с интеграцией стороннего API.",
			Tags:        []string{"React", "JavaScript", "API"},
			Link:        "#",
		},
	}

	for _, project := range seedProjects {
		_, err := db.Exec(`
			INSERT INTO projects (title, description, tags, link)
			VALUES ($1, $2, $3, $4)
			ON CONFLICT (title) DO NOTHING
		`, project.Title, project.Description, pq.Array(project.Tags), project.Link)
		if err != nil {
			return fmt.Errorf("seed project %q: %w", project.Title, err)
		}
	}

	return nil
}

func projectsHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	w.Header().Set("Content-Type", "application/json")

	// ОБРАБОТКА GET-ЗАПРОСА: Читаем проекты из PostgreSQL
	if r.Method == http.MethodGet {
		rows, err := db.Query("SELECT id, title, description, tags, link FROM projects")
		if err != nil {
			http.Error(w, "Ошибка при запросе к БД", http.StatusInternalServerError)
			log.Println("Ошибка Query:", err)
			return
		}
		defer rows.Close()

		// ИСПРАВЛЕНИЕ: инициализируем срез как пустой массив вместо nil
		projects := make([]Project, 0)

		for rows.Next() {
			var p Project
			err := rows.Scan(&p.ID, &p.Title, &p.Description, (*pq.StringArray)(&p.Tags), &p.Link)
			if err != nil {
				http.Error(w, "Ошибка сканирования данных", http.StatusInternalServerError)
				log.Println("Ошибка Scan:", err)
				return
			}
			projects = append(projects, p)
		}

		json.NewEncoder(w).Encode(projects)
		return
	}

	// ОБРАБОТКА POST-ЗАПРОСА: Добавляем проект в PostgreSQL
	if r.Method == http.MethodPost {
		var newProject Project
		err := json.NewDecoder(r.Body).Decode(&newProject)
		if err != nil {
			http.Error(w, "Некорректный JSON", http.StatusBadRequest)
			return
		}

		// SQL-запрос для вставки данных в таблицу
		query := "INSERT INTO projects (title, description, tags, link) VALUES ($1, $2, $3, $4) RETURNING id"

		// Выполняем запрос и получаем сгенерированный базой ID
		err = db.QueryRow(query, newProject.Title, newProject.Description, pq.Array(newProject.Tags), newProject.Link).Scan(&newProject.ID)
		if err != nil {
			http.Error(w, "Ошибка сохранения в БД", http.StatusInternalServerError)
			log.Println("Ошибка INSERT:", err)
			return
		}

		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]string{"message": "Проект успешно сохранен в PostgreSQL! 🎉"})
		return
	}
}

func main() {
	// 1. Загружаем переменные из файла .env
	err := godotenv.Load()
	if err != nil {
		log.Println("Предупреждение: Файл .env не найден, берутся системные переменные")
	}

	// 2. Достаем строку подключения из окружения
	connStr := os.Getenv("DB_URL")
	if connStr == "" {
		log.Fatal("Ошибка: Переменная окружения DB_URL не задана!")
	}

	// 3. Открываем подключение к базе данных
	db, err = sql.Open("pgx", connStr)
	if err != nil {
		log.Fatal("Ошибка конфигурации БД:", err)
	}
	defer db.Close()

	err = db.Ping()
	if err != nil {
		log.Fatal("Не удалось подключиться к PostgreSQL:", err)
	}
	fmt.Println("🐘 Успешное подключение к PostgreSQL через .env!")

	// 4. Достаем порт для сервера (если не задан, используем 8080 по умолчанию)
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	if err := migrateProjects(); err != nil {
		log.Fatal("project migration failed:", err)
	}

	http.HandleFunc("/api/projects", projectsHandler)
	fmt.Printf("🌐 API запущен на http://localhost:%s/api/projects\n", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
