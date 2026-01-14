📦 SAKU

SAKU (Satu Aplikasi untuk Kinerja Unggul) adalah aplikasi modular monolith berbasis Laravel + Inertia + Vue yang dikembangkan oleh BPS Kabupaten Sumbawa Barat.
Aplikasi ini dirancang agar setiap modul dapat dikembangkan secara terpisah, namun tetap terintegrasi dalam satu platform utama.

Sebagai aplikasi induk, SAKU menjadi wadah berbagai inovasi berbasis Laravel di BPS Kabupaten Sumbawa Barat. Kehadiran SAKU mendukung peningkatan kinerja organisasi secara lebih efektif, efisien, dan berkesinambungan..

✨ Fitur Utama

- Arsitektur modular (app-modules/\*)
- Integrasi Laravel, Inertia.js, dan Vue.js
- Autoload modul dinamis
- Autentikasi dan Otorisasi User Bawaan Laravel dengan Memanfaatkan SSO BPS
- Sistem routing otomatis per modul

📚 Package yang Digunakan

- Laravel 12
- Vue 3, Frontend framework
- [InterNACHI/modular](https://github.com/InterNACHI/modular)

⚙️ Instalasi

- Clone repository ini
- Jalankan composer install untuk menginstal dependensi PHP
- Lanjutkan jalankan composer update untuk mengupdate module
- Jalankan npm install untuk menginstal dependensi JavaScript
- Salin .env.example menjadi .env dan sesuaikan konfigurasi database
- Jalankan php artisan key:generate
- Migrasi database dengan php artisan migrate
- Jalankan development server dengan php artisan serve dan npm run dev

📂 Modul

- Aplikasi ini terdiri dari beberapa modul yang dikelola di folder app-modules/.
- Setiap modul memiliki README sendiri untuk penjelasan detail.
- Daftar modul yang ada

- [[MAIN] Module Utama, Authentikasi & Authorisasi](./app-modules/main/README.md)
- [[CLOD] Cloud Storage Collaboration](./app-modules/clod/README.md)
- [[KNMS] Knowledge Management System](./app-modules/knms/README.md)
- [[MARE] Manajemen Risiko](./app-modules/mare/README.md)
- [[INVS] KREASI (Katalog Repositori Inovasi)](./app-modules/invs/README.md)

👨‍💻 Kontribusi

Silakan buat PR atau issue jika ingin berkontribusi dalam pengembangan aplikasi ini.

Created with love
Fatih Mahawisesa
BPS Kabupaten Sumbawa Barat
