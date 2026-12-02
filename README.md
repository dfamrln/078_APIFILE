## 🧪 Dokumentasi Pengujian API (Postman)

### 1. Autentikasi (`Auth`)

#### Registrasi Pengguna (`POST /api/register`)
Mendaftarkan akun pengguna baru ke dalam sistem (`201 Created`).
<img width="960" height="540" alt="Screenshot 2026-12-02 100722" src="https://github.com/user-attachments/assets/4585e95c-9f22-4b1e-aac3-21112395ba6b" />


#### Login Pengguna (`POST /api/login`)
Melakukan autentikasi pengguna menggunakan email dan password untuk mendapatkan JWT Token (`200 OK`).
<img width="960" height="540" alt="Screenshot 2026-12-02 100753" src="https://github.com/user-attachments/assets/b1b5dc0a-7eb2-4443-9cec-372ad0754de9" />


#### Konfigurasi Bearer Token (`Authorization`)
Memasukkan JWT Token hasil login ke tab **Authorization (Bearer Token)** untuk mengakses endpoint yang diproteksi.
<img width="960" height="540" alt="Screenshot 2026-12-02 100846" src="https://github.com/user-attachments/assets/b91ecba1-9669-47f0-881a-e86818beb38d" />


---

### 2. Manajemen Genre (`/api/genre`)

#### Tambah Genre (`POST /api/genre`)
Menambahkan data genre baru (`201 Created`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101156" src="https://github.com/user-attachments/assets/6ec03bd9-5dc0-44f7-8470-9bd0cbedba6d" />


#### Lihat Semua Genre (`GET /api/genre`)
Menampilkan seluruh daftar genre yang tersimpan di database (`200 OK`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101240" src="https://github.com/user-attachments/assets/8261febc-334b-4efa-a7f1-484ca5571694" />

#### Perbarui Genre (`PUT /api/genre/:id`)
Memperbarui data genre berdasarkan ID (`200 OK`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101329" src="https://github.com/user-attachments/assets/708ac944-cb6b-4adf-b0a4-396cb064c6b5" />

#### Hapus Genre (`DELETE /api/genre/:id`)
Menghapus data genre berdasarkan ID (`200 OK`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101344" src="https://github.com/user-attachments/assets/3b566b7a-d9df-4754-b599-04b84e827acf" />

---

### 3. Manajemen Komik (`/api/komik`)

#### Tambah Komik (`POST /api/komik`)
Menambahkan data komik baru beserta relasi `penulis_id` dan `genre_ids` (`201 Created`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101519" src="https://github.com/user-attachments/assets/bd734e01-d236-4c67-8252-841657e98691" />

#### Lihat Semua Komik (`GET /api/komik/`)
Menampilkan seluruh daftar komik beserta informasi penulis terkait (`200 OK`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101541" src="https://github.com/user-attachments/assets/2cbc7121-9f00-4af3-89bc-669f866b0d3d" />

#### Perbarui Komik (`PUT /api/komik/:id`)
Memperbarui data komik berdasarkan ID (`200 OK`).
<img width="960" height="540" alt="Screenshot 2026-12-02 101622" src="https://github.com/user-attachments/assets/92932f1a-4baf-4040-bfa8-49daf17f132b" />

#### Hapus Komik (`DELETE /api/komik/:id`)
Menghapus data komik berdasarkan ID (`200 OK`).
