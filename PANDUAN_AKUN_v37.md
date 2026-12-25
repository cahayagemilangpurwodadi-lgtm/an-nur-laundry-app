# Panduan membuka pendaftaran akun (v37)

Aplikasi v37 bisa langsung dipakai seperti biasa **tanpa** langkah apa pun di bawah ini. Langkah ini hanya untuk membuka
pendaftaran Owner dan Staff. Kerjakan berurutan, sekali saja.

## 1. Jalankan SQL pemisahan usaha

1. Buka [SQL Editor Supabase](https://supabase.com/dashboard/project/lfgdwnarwqbibbigrwgk/sql/new).
2. Salin seluruh isi `AKUN_DAN_PEMISAHAN_USAHA.sql`, tempel, lalu tekan **Run**.
3. Hasil yang benar: kolom `hasil` berisi **OK**, dan angka `transaksi` sama dengan `transaksi_di_cadangan`.

Kalau muncul tulisan merah, tidak ada yang berubah. Kirim saja tangkapan layarnya.

Sesudah langkah ini:
- Semua data yang ada sekarang menjadi milik usaha AN-NUR. Akun Owner dan Staff yang lama tetap bisa masuk dengan password yang sama.
- Pakai v37 di semua perangkat. Di versi lama, transaksi tetap jalan, tetapi Owner tidak bisa menyimpan pengaturan tampilan Staff dan gaji.
- Staff baru ditambah lewat **kode undangan** di aplikasi, bukan lagi dibuat di Supabase.
- Salinan data sebelum perubahan tersimpan di database, di skema `cadangan_sebelum_v37`.

## 2. Alamat aplikasi

Buka [URL Configuration](https://supabase.com/dashboard/project/lfgdwnarwqbibbigrwgk/auth/url-configuration).
- **Site URL:** `https://an-nur-laundry-app.netlify.app/`
- **Redirect URLs:** tambahkan `https://an-nur-laundry-app.netlify.app/**`

## 3. Aturan email dan password

Buka [pengaturan Email](https://supabase.com/dashboard/project/lfgdwnarwqbibbigrwgk/auth/providers?provider=Email).
- **Confirm email:** nyala. Kalau mati, orang bisa mendaftar dengan email yang bukan miliknya.
- **Minimum password length:** 8
- **Password requirements:** huruf dan angka (letters and digits)

Akun lama yang passwordnya lebih pendek tetap bisa masuk.

## 4. Pengirim email

Pengirim bawaan Supabase hanya mengirim ke email anggota tim Supabase Anda, jadi pendaftar lain tidak akan menerima apa-apa.
Yang gratis dan paling mudah adalah Gmail, sebaiknya akun Gmail khusus usaha.

1. Di akun Gmail itu, nyalakan **Verifikasi 2 langkah**, lalu buat **Sandi aplikasi** di
   [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords). Anda mendapat 16 huruf.
2. Buka [pengaturan SMTP](https://supabase.com/dashboard/project/lfgdwnarwqbibbigrwgk/auth/smtp), nyalakan **custom SMTP**, lalu isi:

| Kolom | Isi |
|---|---|
| Sender email | alamat Gmail itu |
| Sender name | `AN-NUR LAUNDRY`, atau nama umum seperti `Aplikasi Kasir Laundry`. Satu nama ini dipakai untuk semua usaha |
| Host | `smtp.gmail.com` |
| Port | `465` |
| Username | alamat Gmail itu |
| Password | 16 huruf sandi aplikasi |

Sandi aplikasi hanya diisi di halaman Supabase itu. Jangan dikirim lewat chat, termasuk ke saya.

## 5. Tulisan email dalam bahasa Indonesia (boleh dilewati)

Buka [Email Templates](https://supabase.com/dashboard/project/lfgdwnarwqbibbigrwgk/auth/templates).

**Confirm sign up.** Judul: `Verifikasi email Anda`

```html
<h2>Verifikasi email Anda</h2>
<p>Tekan tautan ini untuk menyelesaikan pendaftaran:</p>
<p><a href="{{ .ConfirmationURL }}">Verifikasi email saya</a></p>
<p>Kalau Anda tidak merasa mendaftar, abaikan email ini.</p>
```

**Reset password.** Judul: `Buat password baru`

```html
<h2>Buat password baru</h2>
<p>Tekan tautan ini untuk membuat password baru:</p>
<p><a href="{{ .ConfirmationURL }}">Buat password baru</a></p>
<p>Kalau Anda tidak memintanya, abaikan email ini. Password lama tetap berlaku.</p>
```

## 6. Menambah Staff

1. Owner membuka **Pengaturan → Akun → Akun Staff**, lalu menekan **Buat kode undangan**.
2. Kirim kodenya lewat WhatsApp. Satu kode untuk satu orang, berlaku 7 hari.
3. Staff menekan **Daftar akun baru → Staff**, mengisi kodenya, lalu memverifikasi email.
4. Staff yang berhenti: tekan **Nonaktifkan**. Akunnya langsung tidak bisa membuka data, catatan transaksinya tetap ada.

Tautan di email dan di pesan undangan membuka alamat web yang sedang tayang. Lupa password dan tautan undangan baru berfungsi penuh
setelah v37 tayang di alamat itu. Sebelum itu, pendaftaran masih bisa dicoba: ketik kodenya sendiri, verifikasi email, lalu masuk lagi di v37.

## Yang perlu diketahui

- **Usaha lain mendapat ruang kerja kosong** dengan data, tarif, rekening, dan pengaturan sendiri. Mereka tidak bisa melihat data AN-NUR,
  dan AN-NUR tidak bisa melihat data mereka.
- **Khusus AN-NUR:** QRIS AN-NUR, arsip struk ke Google Drive, dan pembaca foto. Ketiganya memakai akun milik Anda, jadi tidak dibuka untuk usaha lain.
- **Kapasitas Supabase dipakai bersama.** Makin banyak usaha yang mendaftar, makin cepat jatah gratisnya terpakai.
- **Menutup pendaftaran:** matikan **Allow new users to sign up** di
  [Sign In / Providers](https://supabase.com/dashboard/project/lfgdwnarwqbibbigrwgk/auth/providers). Akun yang sudah ada tetap bisa masuk.
- **Membatalkan langkah 1:** jalankan `BATALKAN_v37.sql`. Hanya bisa selama belum ada usaha lain yang mendaftar.
