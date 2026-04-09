# Redis Caching Strategy

Untuk memastikan response yang sangat cepat (sub-millisecond latency), berikut adalah strategi penggunaan Redis pada sistem pemesanan hotel:

## 1. Hash: Profil Hotel
- **Key Pattern:** `hotel:{id}`
- **Tujuan:** Menyimpan data statis profil hotel (nama, deskripsi, alamat, fasilitas).
- **Update Mechanism:** Cache diupdate/invalidate otomatis hanya ketika admin mengubah profil hotel.
- **TTL:** 24 Jam.

## 2. JSON/String: Daftar Kamar (Rate List)
- **Key Pattern:** `hotel:{id}:rooms`
- **Tujuan:** Menyimpan tipe-tipe kamar berserta Base Price.
- **Update Mechanism:** Invalidate ketika ada harga atau deskripsi yang diubah.
- **TTL:** 2 Jam.

## 3. String Counter: Room Availability
- **Key Pattern:** `room:{room_id}:availability:{YYYY-MM-DD}`
- **Tujuan:** Track jumlah kamar yang tersedia *per tipe kamar per hari*.
- **Mekanisme Atomik:** Pemesanan (Booking) akan menggunakan Redis `DECR` secara atomik di dalam Redlock / Distributed Lock untuk *concurrency* guna menghindari **Overbooking**.
- **Sync:** Jika Booking berhasil, nilai ketersediaan ini ditulis sinkron ke database MySQL. Jika gagal/batal payment (dari webhook Midtrans), di-`INCR` kembali.
