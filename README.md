## 🧪 Dokumentasi Pengujian API (Postman)

### 1. Autentikasi (`Auth`)

#### Registrasi Pengguna (`POST /api/register`)
Mendaftarkan akun pengguna baru ke dalam sistem (`201 Created`).
<img width="960" height="540" alt="Screenshot 2026-12-02 100722" src="https://github.com/user-attachments/assets/4585e95c-9f22-4b1e-aac3-21112395ba6b" />


#### Login Pengguna (`POST /api/login`)
Melakukan autentikasi pengguna menggunakan email dan password untuk mendapatkan JWT Token (`200 OK`).
![Login Pengguna](screenshots/Screenshot%202026-12-02%20100753.png)

#### Konfigurasi Bearer Token (`Authorization`)
Memasukkan JWT Token hasil login ke tab **Authorization (Bearer Token)** untuk mengakses endpoint yang diproteksi.
![Bearer Token](screenshots/Screenshot%202026-12-02%20100846.png)

---

### 2. Manajemen Genre (`/api/genre`)

#### Tambah Genre (`POST /api/genre`)
Menambahkan data genre baru (`201 Created`).
![Tambah Genre](screenshots/Screenshot%202026-12-02%20101156.png)

#### Lihat Semua Genre (`GET /api/genre`)
Menampilkan seluruh daftar genre yang tersimpan di database (`200 OK`).
![Lihat Semua Genre](screenshots/Screenshot%202026-12-02%20101240.png)

#### Perbarui Genre (`PUT /api/genre/:id`)
Memperbarui data genre berdasarkan ID (`200 OK`).
![Perbarui Genre](screenshots/Screenshot%202026-12-02%20101329.png)

#### Hapus Genre (`DELETE /api/genre/:id`)
Menghapus data genre berdasarkan ID (`200 OK`).
![Hapus Genre](screenshots/Screenshot%202026-12-02%20101344.png)

---

### 3. Manajemen Komik (`/api/komik`)

#### Tambah Komik (`POST /api/komik`)
Menambahkan data komik baru beserta relasi `penulis_id` dan `genre_ids` (`201 Created`).
![Tambah Komik](screenshots/Screenshot%202026-12-02%20101519.png)

#### Lihat Semua Komik (`GET /api/komik/`)
Menampilkan seluruh daftar komik beserta informasi penulis terkait (`200 OK`).
![Lihat Semua Komik](screenshots/Screenshot%202026-12-02%20101541.png)

#### Perbarui Komik (`PUT /api/komik/:id`)
Memperbarui data komik berdasarkan ID (`200 OK`).
![Perbarui Komik](screenshots/Screenshot%202026-12-02%20101622.png)

#### Hapus Komik (`DELETE /api/komik/:id`)
Menghapus data komik berdasarkan ID (`200 OK`).
![Hapus Komik](screenshots/Screenshot%202026-12-02%20101638.png)
