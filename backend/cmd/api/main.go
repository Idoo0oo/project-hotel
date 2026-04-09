package main

import (
	"log"
	"net/http"
	"os"

	"hotel-booking-backend/internal/handlers"
	"hotel-booking-backend/internal/repository"
	"hotel-booking-backend/pkg/db"
	"github.com/joho/godotenv"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found or error loading it, using system variables")
	}

	// Initialize Database Connection
	database, err := db.InitMySQL()
	if err != nil {
		log.Println("Warning: Failed to connect to MySQL:", err)
		log.Println("Server will still start for health check.")
	} else {
		log.Println("Successfully connected to MySQL database!")
		defer database.Close()
	}

	// Initialize basic router multiplexer
	mux := http.NewServeMux()
	
	// Basic Health Check endpoint
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"success", "message":"Hotel Booking API is running smoothly!"}`))
	})

	// Initialize Repositories
	hotelRepo := repository.NewHotelRepository(database)
	userRepo := repository.NewUserRepository(database)

	// Initialize Handlers
	hotelHandler := handlers.NewHotelHandler(hotelRepo)
	authHandler := handlers.NewAuthHandler(userRepo)

	// Endpoints
	mux.HandleFunc("GET /api/hotel", hotelHandler.GetHotelProfile)
	mux.HandleFunc("GET /api/rooms", hotelHandler.GetRooms)
	
	// Auth Endpoints
	mux.HandleFunc("POST /api/auth/register", authHandler.Register)
	mux.HandleFunc("POST /api/auth/login", authHandler.Login)

	// Start Server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	
	log.Printf("Server is starting on port %s", port)
	if err := http.ListenAndServe(":"+port, mux); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
