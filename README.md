# MyTaskList App 📝

Aplikasi To-Do List modern dan interaktif yang dibangun menggunakan React Native dan Expo framework. Proyek ini memenuhi standar kurikulum Outcome-Based Education (OBE) dengan mengintegrasikan seluruh materi fundamental dari modul P01 hingga P06 secara bersih, terstruktur, dan optimal.

---

## 👤 Identitas Mahasiswa
* **Nama :** Maxwell Osse Tarigan
* **NIM  :** 243303621224

---

## 📝 Deskripsi Aplikasi
MyTaskList App adalah aplikasi manajemen tugas harian berbasis mobile yang dirancang dengan antarmuka *Dark Mode* elegan untuk kenyamanan visual pengguna. Aplikasi ini mengintegrasikan komponen inti React Native, manajemen state dinamis, penanganan form input adaptif terhadap keyboard, serta optimasi render daftar menggunakan arsitektur komponen lokal. Dilengkapi dengan fitur filter status dan counter statistik real-time, aplikasi ini memberikan pengalaman pengguna yang intuitif dan responsif saat mengelola produktivitas harian.

---

## ✨ Fitur yang Diimplementasikan (Checklist)

### ✅ Requirement Wajib
- [✅] **Setup & Running di HP Fisik (P01):** Aplikasi dikembangkan menggunakan `create-expo-app` dan berhasil diuji langsung menggunakan Expo Go di smartphone fisik via QR Code.
- [✅] **Komponen Dasar & Layouting (P02 & P03):** Implementasi komponen inti (`View`, `Text`, `TouchableOpacity`, `TextInput`) menggunakan penataan gaya terpusat `StyleSheet.create` dan arsitektur Flexbox tanpa *inline style*.
- [✅] **State Management dengan Hooks (P04):** Memanfaatkan react `useState` untuk menangani perubahan data list tugas, teks masukan, status error, dan kondisi filter secara dinamis beserta *conditional rendering*.
- [✅] **Form Input & Validasi UX (P05):** Penggunaan komponen teks input yang dibungkus rapi oleh `KeyboardAvoidingView` agar layout otomatis terdorong naik saat mengetik, serta validasi anti-kosong dengan *feedback* pesan eror berwarna merah.
- [✅] **Dynamic List dengan FlatList (P06):** Merender kumpulan data secara optimal menggunakan performa `FlatList`, lengkap dengan pengenal unik `keyExtractor` dan penanganan kondisi layar kosong via `ListEmptyComponent`.
- [✅] **Fitur CRUD Esensial:** Mendukung penambahan tugas baru (*Add*) dan penghapusan tugas tertentu (*Delete*).

### 🏆 Fitur Bonus (Nilai Tambahan)
- [✅] **Fitur "Mark as Done":** Menyelesaikan tugas secara instan dengan mencentang checkbox, memicu coretan teks (*line-through*), dan meredupkan warna kartu tugas secara otomatis.
- [✅] **Counter Statistik:** Menampilkan teks agregat progres tugas secara real-time (*"X task selesai dari Y total"*).
- [✅] **Filter View Terintegrasi:** Tab kategori fungsional untuk menyaring tampilan tugas berdasarkan status (*Semua / Aktif / Selesai*).
- [✅] **UI Profesional & Konsisten:** Balutan tema gelap (*Dark Mode Theme*) dengan tipografi tajam, shadow halus, serta tata letak yang ergonomis.

---

## 📸
![Preview Aplikasi](result.jpeg)
