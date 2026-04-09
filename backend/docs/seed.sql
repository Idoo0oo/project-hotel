-- JHL Solitaire Gading Serpong Seed Data
-- WARNING: This will reset your hotel and room data for the JHL Pitch.

DELETE FROM bookings;
DELETE FROM rooms;
DELETE FROM hotels;

INSERT INTO hotels (id, name, description, address, city, phone, email)
VALUES (
    'hotel-1001', 
    'JHL Solitaire Gading Serpong', 
    'Sebuah mahakarya hotel bintang 5 yang menghadirkan kemewahan memukau. Berada di jantung Gading Serpong, berdekatan dengan ICE dan pusat perbelanjaan bergengsi.',
    'Jl. Gading Serpong Boulevard, Curug Sangereng, Kelapa Dua', 
    'Tangerang, Banten', 
    '+62 21 3950 3000', 
    'info@jhlsolitaire.com'
);

INSERT INTO rooms (id, hotel_id, name, description, capacity, base_price, quantity) VALUES
('room-js-01', 'hotel-1001', 'Premier Room', 'Kamar elegan seluas 35 meter persegi yang dirancang sebagai tempat peristirahatan damai dengan pemandangan cakrawala Tangerang.', 2, 2500000.00, 15),
('room-js-02', 'hotel-1001', 'Junior Suite', 'Tata letak yang luas seluas 45 meter persegi dengan jendela dua sisi (double-faced) yang mengesankan, memberikan pemandangan panorama luas.', 3, 4000000.00, 10),
('room-js-03', 'hotel-1001', 'Executive Suite', 'Sangat ideal untuk pelancong bisnis atau keluarga, kamar dengan luas 56 sqm ini menampilkan ruang tamu terpisah yang prestisius.', 4, 6000000.00, 5),
('room-js-04', 'hotel-1001', 'Solitaire Signature Suite', 'Diciptakan khusus bagi Anda yang mencari kemewahan kelas atas (129 sqm). Menampilkan meja makan panjang, area kerja eksekutif, serta bathtub terpisah.', 4, 12000000.00, 2),
('room-js-05', 'hotel-1001', 'Chairman Suite Room', 'Akomodasi paling ekspansif (227 sqm), menawarkan puncak pengalaman hidup super mewah seorang pemimpin dengan fasilitas premium tanpa kompromi.', 6, 20000000.00, 1);
