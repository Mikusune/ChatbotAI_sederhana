# Chatbot AI Sederhana

Ini adalah aplikasi chatbot sederhana yang menggunakan Node.js, Express, dan Gemini API.

## Pengaturan dan Instalasi

### 1. Instal Dependensi

Pertama, Anda perlu menginstal paket Node.js yang diperlukan. Buka terminal Anda di direktori proyek dan jalankan:

```bash
npm install
```

### 2. Dapatkan Kunci API Anda

Untuk menggunakan Gemini API, Anda memerlukan kunci API.

1.  Buka [Google AI for Developers](https://makersuite.google.com/)
2.  Klik **"Dapatkan kunci API"** dan buat kunci API baru.
3.  Salin kunci API yang dihasilkan.

### 3. Konfigurasikan Kunci API Anda

Di direktori proyek, Anda akan menemukan file bernama `.env`. Buka dan ganti `YOUR_API_KEY` dengan kunci API yang Anda peroleh.

```
API_KEY=kunci-api-baru-anda-di-sini
```

### 4. Jalankan Aplikasi

Setelah dependensi diinstal dan kunci API dikonfigurasi, Anda dapat memulai server dengan menjalankan:

```bash
npm start
```

Aplikasi akan tersedia di [http://localhost:3000](http://localhost:3000).