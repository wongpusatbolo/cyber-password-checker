# Cyber Password Strength Checker 🛡️

Aplikasi web modern dan canggih untuk mengevaluasi kekuatan kata sandi (password) secara *real-time*. Dibangun dengan antarmuka bertema **Cyber Security Dashboard** dan ditenagai oleh algoritma standar industri **zxcvbn** (dikembangkan oleh Dropbox) untuk estimasi keamanan yang mutlak dan sangat akurat.

## 🌟 Fitur Utama

- ⚡ **Analisis Super Cepat & Real-Time**: Kekuatan password dievaluasi dalam hitungan milidetik setiap kali Anda mengetik.
- 🧠 **zxcvbn Engine**: Menggunakan algoritma cerdas yang mendeteksi pola keyboard (`qwerty`), kamus kata umum, repetisi, dan data password bocor/pasaran. Bukan sekadar hitungan karakter huruf besar/kecil.
- ⏱️ **Estimasi Waktu Pembobolan (Crack Time)**: Menampilkan estimasi matematis yang realistis berapa lama hacker dapat menembus password Anda secara *offline slow hashing* (Instantly hingga Centuries).
- 🔑 **Advanced Password Generator**: Buat password acak yang sangat kuat dengan kustomisasi panjang karakter, huruf besar, huruf kecil, angka, dan simbol. Dilengkapi fitur *Copy to Clipboard*.
- 📊 **Dashboard Analitik & Histori**: Lacak 10 pengujian password terakhir yang tersimpan di *Local Storage* browser beserta ringkasan statistiknya.
- 📥 **Export Report**: Unduh hasil pengujian Anda dalam format `JSON` atau `TXT`.
- 🎨 **Modern Cyber UI/UX**: Tampilan *Dark Mode* profesional dengan warna *cyan* dan neon layaknya alat keamanan siber sungguhan. Responsif untuk HP maupun Desktop.

## 💻 Teknologi yang Digunakan

- **Backend**: Python 3, Flask
- **Frontend**: HTML5, Vanilla CSS3, Vanilla JavaScript
- **Engine**: [zxcvbn](https://github.com/dropbox/zxcvbn) via CDN
- **Fonts & Icons**: Google Fonts (Poppins), FontAwesome 6

## 🚀 Cara Instalasi & Menjalankan

Aplikasi ini sangat mudah dijalankan di environment lokal Anda.

### 1. Clone Repository
```bash
git clone https://github.com/wongpusatbolo/cyber-password-checker.git
cd cyber-password-checker
```

### 2. Buat Virtual Environment (Sangat Disarankan)
```bash
python3 -m venv venv
source venv/bin/activate  # Untuk Linux/Mac
# venv\Scripts\activate   # Untuk Windows
```

### 3. Install Dependencies
Satu-satunya dependency untuk backend adalah Flask.
```bash
pip install Flask
```

### 4. Jalankan Aplikasi
```bash
python app.py
```

### 5. Buka di Browser
Akses aplikasi melalui browser Anda pada alamat:
`http://127.0.0.1:5000`

## 📂 Struktur Direktori

```text
cyber_password_checker/
│
├── app.py                  # Entry point aplikasi Flask
├── .gitignore              # Konfigurasi Git ignore
├── README.md               # Dokumentasi proyek
│
├── templates/
│   └── index.html          # File HTML (UI Dashboard)
│
└── static/
    ├── style.css           # Desain modern dark mode
    └── script.js           # Logika zxcvbn, UI update, histori, & generator
```

## 🤝 Kontribusi

Kontribusi selalu diterima! Jika Anda ingin menambahkan fitur, memperbaiki bug, atau menyempurnakan UI:
1. Fork repository ini
2. Buat branch fitur Anda (`git checkout -b fitur-keren-anda`)
3. Commit perubahan Anda (`git commit -m 'Menambahkan fitur keren'`)
4. Push ke branch (`git push origin fitur-keren-anda`)
5. Buka Pull Request

## 📝 Lisensi

Proyek ini bersifat *Open-Source* dan tersedia di bawah Lisensi MIT. Anda bebas menggunakan, memodifikasi, dan mendistribusikannya untuk keperluan pribadi maupun komersial.

---
*Dibuat dengan ❤️ untuk keamanan siber yang lebih baik.*
