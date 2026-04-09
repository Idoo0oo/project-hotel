package handlers

import (
	"encoding/json"
	"net/http"

	"hotel-booking-backend/internal/repository"
)

type HotelHandler struct {
	Repo *repository.HotelRepository
}

func NewHotelHandler(repo *repository.HotelRepository) *HotelHandler {
	return &HotelHandler{Repo: repo}
}

func (h *HotelHandler) GetHotelProfile(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	hotel, err := h.Repo.GetHotel()
	if err != nil {
		w.WriteHeader(http.StatusNotFound)
		json.NewEncoder(w).Encode(map[string]string{
			"status": "error",
			"message": "Hotel data not found in DB. Please run database seed.",
		})
		return
	}

	json.NewEncoder(w).Encode(map[string]interface{}{
		"status": "success",
		"data":   hotel,
	})
}

func (h *HotelHandler) GetRooms(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	rooms, err := h.Repo.GetRooms()
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		json.NewEncoder(w).Encode(map[string]string{
			"status": "error",
			"message": "Failed to fetch rooms from DB",
		})
		return
	}

	json.NewEncoder(w).Encode(map[string]interface{}{
		"status": "success",
		"data":   rooms,
	})
}
