package repository

import (
	"database/sql"
	"hotel-booking-backend/internal/models"
)

type HotelRepository struct {
	db *sql.DB
}

func NewHotelRepository(db *sql.DB) *HotelRepository {
	return &HotelRepository{db: db}
}

func (r *HotelRepository) GetHotel() (*models.Hotel, error) {
	// For MVP, we get the first hotel since it's a single-tenant platform
	query := "SELECT id, name, description, address, city, phone, email FROM hotels LIMIT 1"
	row := r.db.QueryRow(query)

	var h models.Hotel
	// Using NullString for nullable text fields
	var desc, phone, email sql.NullString
	
	err := row.Scan(&h.ID, &h.Name, &desc, &h.Address, &h.City, &phone, &email)
	if err != nil {
		return nil, err
	}
	
	h.Description = desc.String
	h.Phone = phone.String
	h.Email = email.String
	
	return &h, nil
}

func (r *HotelRepository) GetRooms() ([]*models.Room, error) {
	query := "SELECT id, hotel_id, name, description, capacity, base_price, quantity FROM rooms"
	rows, err := r.db.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var rooms []*models.Room
	for rows.Next() {
		var rm models.Room
		var desc sql.NullString
		
		err := rows.Scan(&rm.ID, &rm.HotelID, &rm.Name, &desc, &rm.Capacity, &rm.BasePrice, &rm.Quantity)
		if err != nil {
			return nil, err
		}
		
		rm.Description = desc.String
		rooms = append(rooms, &rm)
	}
	
	// Return empty array instead of null if empty
	if rooms == nil {
		rooms = []*models.Room{}
	}
	return rooms, nil
}
