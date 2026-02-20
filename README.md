# 📚 Bookshelf API

REST API sederhana untuk mengelola data buku, dibangun menggunakan **Node.js** dan **Hapi Framework**.

## Fitur

- Menambahkan buku baru
- Menampilkan seluruh daftar buku
- Menampilkan detail buku berdasarkan ID
- Memperbarui data buku
- Menghapus buku
- Filter buku berdasarkan **nama**, **status baca**, dan **status selesai**

## Tech Stack

- **Runtime**: Node.js
- **Framework**: @hapi/hapi
- **ID Generator**: nanoid v3
- **Linter**: ESLint (Airbnb Base)

## Instalasi

```bash
# Clone repository
git clone https://github.com/fajarudinzakariya/Bookshelf-API.git

# Masuk ke direktori
cd Bookshelf-API

# Install dependencies
npm install
```

## Menjalankan Server

```bash
npm run start
```

Server akan berjalan di `http://localhost:9000`.

## API Endpoints

| Method | Endpoint          | Deskripsi              |
| ------ | ----------------- | ---------------------- |
| POST   | `/books`          | Menambahkan buku baru  |
| GET    | `/books`          | Mengambil seluruh buku |
| GET    | `/books/{bookId}` | Mengambil detail buku  |
| PUT    | `/books/{bookId}` | Memperbarui data buku  |
| DELETE | `/books/{bookId}` | Menghapus buku         |

### Query Parameters (GET /books)

| Parameter  | Nilai  | Deskripsi                                  |
| ---------- | ------ | ------------------------------------------ |
| `name`     | string | Filter berdasarkan nama (case-insensitive) |
| `reading`  | 0 / 1  | Filter berdasarkan status sedang dibaca    |
| `finished` | 0 / 1  | Filter berdasarkan status selesai dibaca   |

## Struktur Proyek

```
Bookshelf-API/
├── src/
│   ├── books.js      # Penyimpanan data in-memory
│   ├── handler.js    # Handler untuk setiap endpoint
│   ├── routes.js     # Definisi routes
│   └── server.js     # Konfigurasi & inisialisasi server
├── .eslintrc.json
└── package.json
```

## Author

**Mohammad Ferry Irwansyah** — [GitHub](https://github.com/Ferryir)
