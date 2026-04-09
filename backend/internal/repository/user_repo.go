package repository

import (
	"database/sql"
	"errors"

	"hotel-booking-backend/internal/models"
)

type UserRepository struct {
	DB *sql.DB
}

func NewUserRepository(db *sql.DB) *UserRepository {
	return &UserRepository{DB: db}
}

func (repo *UserRepository) CreateUser(user *models.User) error {
	query := `
		INSERT INTO users (id, name, email, phone, password_hash, role)
		VALUES (?, ?, ?, ?, ?, ?)`
	_, err := repo.DB.Exec(query, user.ID, user.Name, user.Email, user.Phone, user.PasswordHash, user.Role)
	return err
}

func (repo *UserRepository) GetUserByEmail(email string) (*models.User, error) {
	query := `SELECT id, name, email, phone, password_hash, role, created_at FROM users WHERE email = ?`
	row := repo.DB.QueryRow(query, email)

	var u models.User
	err := row.Scan(&u.ID, &u.Name, &u.Email, &u.Phone, &u.PasswordHash, &u.Role, &u.CreatedAt)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil // Not found
		}
		return nil, err
	}
	return &u, nil
}
