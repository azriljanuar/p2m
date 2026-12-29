# p2m

Backend project built with **Bun**, **ElysiaJS**, **Drizzle ORM**, and **MySQL**.

## Prasyarat

- [Bun](https://bun.sh/)
- Server **MySQL** lokal aktif (misalnya via XAMPP) dan database `p2m` sudah dibuat

## Setup

1. Install dependencies:
   ```bash
   bun install
   ```

2. Salin `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL` serta `PORT` jika perlu:
   ```bash
   cp .env.example .env
   ```

3. Generate & jalankan migrasi database:
   ```bash
   bun run db:generate
   bun run db:migrate
   ```
   (Atau gunakan `bun run db:push` untuk sinkronisasi cepat saat development.)

## Menjalankan Server

- **Development** (hot reload):
  ```bash
  bun run dev
  ```
- **Production**:
  ```bash
  bun run start
  ```

## Endpoint Dasar

- `GET /` — Info status aplikasi
- `GET /health` — Health check aplikasi dan koneksi database MySQL
