# Firebase dan Cordova

## 1. Isi konfigurasi Firebase

1. Buat atau pilih proyek di Firebase Console.
2. Aktifkan **Authentication → Email/Password** dan buat **Cloud Firestore**.
3. Daftarkan aplikasi Web pada proyek Firebase.
4. Pastikan objek konfigurasi Web di `www/js/firebase-config.js` menunjuk ke proyek yang benar.
   Nilai konfigurasi Web Firebase digunakan oleh aplikasi klien. Jangan menaruh service-account JSON, private key, atau kata sandi admin di berkas web.
5. Siapkan pengguna Admin di **Authentication → Users**. Buat dokumen `users/{UID}` di Firestore dengan data seperti:

   ```json
   {
     "uid": "UID-dari-Firebase-Authentication",
     "name": "Admin Sarpras",
     "email": "admin@upitra.ac.id",
     "unit": "Sarana dan Prasarana",
     "role": "admin"
   }
   ```

   Peran Admin ditetapkan di Firestore, bukan dari pilihan pengguna pada aplikasi. Setelah login, Admin dapat membuat dan mengelola akun melalui aplikasi.

   Login memakai email dan kata sandi Firebase Authentication. Setelah berhasil, aplikasi wajib membaca `users/{UID}` dan menerima hanya role `admin` atau `user`. Role `admin` membuka fitur penuh; role `user` membuka antarmuka pemantauan, scan, dan pelaporan. Profil yang tidak ada atau role yang tidak valid tidak dapat masuk. Role tidak ditentukan dari alamat email atau kata sandi; profil harus disiapkan melalui Firebase Console atau alur Admin yang sudah tersedia.

## 2. Deploy Firestore rules dan indexes

Pasang Firebase CLI jika belum tersedia, lalu tautkan direktori ini ke proyek Firebase Anda:

```powershell
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules,firestore:indexes --project sistem-inventaris-aset
```

## 3. Siapkan API Admin untuk membuat akun

Pada web, browser mengirim permintaan akun ke API Node.js di `server.js`. API memverifikasi Firebase ID token, memeriksa role Admin di Firestore, lalu memakai Firebase Admin SDK untuk membuat atau memperbarui Authentication dan profil. Pembuatan akun tidak dilakukan langsung oleh browser dan tidak memerlukan Cloud Functions atau paket Blaze.

Siapkan kredensial server melalui salah satu cara berikut:

- Lingkungan Google Cloud: gunakan Application Default Credentials dan beri service account akses Firebase Authentication Admin serta Cloud Datastore User.
- Server lokal: gunakan service-account JSON dengan role yang sama. Simpan file di luar repository, jangan commit atau masukkan ke `www`.
- Untuk kredensial pengguna lokal, Google Cloud CLI juga dapat menyiapkan Application Default Credentials dengan `gcloud auth application-default login`. Perintah `firebase login` saja tidak menyiapkan kredensial Firebase Admin untuk `server.js`.
- Gunakan runtime Node.js 20 atau lebih baru untuk server Admin SDK.

Jalankan server dan aplikasi pada origin yang sama. Contoh PowerShell untuk server lokal:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = "C:\secure\upitra-admin-service-account.json"
$env:FIREBASE_PROJECT_ID = "sistem-inventaris-aset"
npm start
```

Gunakan `npm start`, bukan `npm run start:watch`, karena live-server hanya menyajikan berkas statis dan tidak menyediakan API Admin. Untuk hosting, deploy `server.js` sebagai aplikasi Node.js dan simpan kredensial sebagai secret/identitas server. Hosting statis saja tidak dapat membuat akun Admin.

Cordova memakai callable Cloud Functions karena aplikasi berjalan dari origin lokal perangkat, bukan origin server Node.js. Pengelolaan akun lewat Cordova memerlukan Cloud Functions terdeploy (paket Blaze); tanpa itu, gunakan antarmuka web yang di-host bersama API Node.js.

Deploy fungsi pengelolaan akun dari direktori proyek:

```powershell
npm --prefix functions install
firebase deploy --only functions --project sistem-inventaris-aset
```

Pastikan kedua fungsi `adminUpsertUser` dan `adminDeleteUser` selesai ter-deploy di region `us-central1` sebelum menguji CRUD akun dari aplikasi Cordova. Paket Blaze memerlukan akun penagihan; pemakaian mungkin tetap dalam kuota tanpa biaya, tetapi penggunaan di luar kuota dapat dikenai biaya.

Jangan memberi aplikasi hak tulis langsung ke dokumen role pengguna. Rules Firestore tetap membatasi akses klien; Admin SDK berjalan di server dan memverifikasi role sebelum mengubah akun. Jika profil Firestore gagal disimpan setelah akun Authentication dibuat, API mencoba membatalkan akun baru agar tidak meninggalkan akun tanpa profil.

Data master gedung disimpan di `buildings/{buildingId}` dengan field `name` dan `floors` (daftar nama lantai). Admin dapat menambah, mengubah, dan menghapus gedung/lantai; nama yang sudah dipakai aset atau ruangan ikut diperbarui saat diubah, sedangkan penghapusan lokasi yang masih dipakai ditolak. Deploy rules terbaru agar aplikasi dapat membaca dan mengelola koleksi tersebut:

```powershell
firebase deploy --only firestore:rules --project sistem-inventaris-aset
```

## 4. Pindahkan data prototipe lokal

Login sebagai Admin pada perangkat yang memiliki data prototipe. Jika koleksi cloud masih kosong, aplikasi menampilkan tombol **Pindahkan data lokal ke Firebase**. Tinjau konfirmasi sebelum memindahkan: data contoh prototipe yang tersimpan di browser juga ikut disalin. Pemindahan hanya diizinkan saat koleksi cloud kosong agar tidak menimpa data yang sudah ada.

## 5. Jalankan di web dan Cordova Android

```powershell
npm install
npm start
```

`npm start` membangun client, menjalankan server Node.js yang menyajikan aplikasi sekaligus API Admin, lalu membuka browser. Jika port 8000 sedang digunakan, server mencoba port berikutnya; gunakan URL yang ditampilkan di terminal. Untuk live-reload tampilan saja, jalankan `npm run start:watch`.

Server juga menyediakan endpoint pemantauan:

- `GET /api/health` — status dan uptime API web.
- `GET /api/progress` — kesiapan berkas aplikasi web, Firebase, API server, dan Cordova.
- Buka `/progress.html` untuk melihat ringkasan status di browser.

API pemantauan ini tidak mengakses data inventaris atau menggantikan Firebase. Data aplikasi tetap dibaca dan ditulis oleh Firebase SDK dengan Firestore Security Rules; koneksi cloud baru dapat dipastikan dari dalam aplikasi setelah login berhasil.
Dashboard masih dapat dibuka dengan `npm run start:watch`, tetapi server statis tidak menyediakan endpoint API Admin. Gunakan `npm start` untuk alur kelola akun.

Untuk menyiapkan Android, pasang Android Studio/SDK dan Java yang disyaratkan Cordova, lalu jalankan:

```powershell
npm run cordova:android:add
npm run cordova:android:build
npm run cordova:android:run
```

Web dan Cordova memakai decoder Code 39 ZXing yang dibundel lokal; barcode yang cocok langsung membuka detail aset. Plugin `cordova-plugin-camera` dipakai untuk mengambil foto aset di Android, sedangkan `cordova-plugin-badge` mencoba menampilkan jumlah pesan belum dibaca pada ikon aplikasi. Badge ikon bergantung pada dukungan launcher Android dan dapat tidak muncul pada launcher tertentu. Jumlahnya diperbarui saat aplikasi menerima sinkronisasi; notifikasi pesan saat aplikasi tertutup memerlukan integrasi push terpisah.

Cetak label menggunakan `cordova-plugin-printer` dan `cordova-plugin-androidx-adapter` untuk kompatibilitas AndroidX. Label disusun pada A4 portrait, dua kolom, ukuran tiap label 80 × 16,67 mm, dengan jarak 5 mm. Admin dapat mencetak satu label dari detail aset atau semua label unit di ruangan. Pada dialog cetak Android pilih **Simpan sebagai PDF** untuk menyimpan berkas PDF. Firebase membutuhkan koneksi internet. Firestore cache diaktifkan untuk membantu membaca data saat jaringan terputus; perubahan tersinkron kembali ketika perangkat online.

Foto aset menggunakan Cloud Storage for Firebase. Bucket dengan format `*.firebasestorage.app` memerlukan paket Blaze; pada Spark, operasi Storage dapat gagal. Jika proyek harus tetap di Spark, jangan mengandalkan unggah foto ke Firebase Storage.

## Koleksi Firestore

- `users/{uid}` — profil dan peran akun.
- `assets/{assetId}` — data inventaris.
- `buildings/{buildingId}` — nama gedung dan daftar lantai.
- `rooms/{roomId}` — nama ruangan, gedung, dan lantai.
- `reports/{reportId}` — laporan privat dan balasan Admin.
- `scans/{scanId}` — histori pemindaian.
- `loginHistory/{entryId}` — histori masuk.

Laporan baru dari pengguna harus terkait dengan `assetId` yang menunjuk ke dokumen aset. Pesan disimpan pada `messages` sebagai daftar objek `{ id, senderUid, senderName, senderRole, text, sentAt }`; `adminUnreadCount` dan `userUnreadCount` menghitung pesan yang belum dibaca untuk masing-masing pihak. Status laporan adalah `new` saat pertama dikirim, lalu Admin dapat mengubahnya menjadi `on_process`, `pending`, `cancelled`, atau `done`. Setiap perubahan status dikirim sebagai penanda di tengah percakapan dengan waktu perubahan. Nilai lama `masuk`, `diproses`, dan `selesai` tetap ditampilkan sebagai status yang sesuai agar laporan lama dapat dibaca. Badge jumlah pesan belum dibaca muncul di navigasi Laporan; badge ikon aplikasi bergantung pada dukungan launcher. Deploy rules berikut agar pembuatan laporan aset, pesan, status, dan penanda sudah dibaca diizinkan:

```powershell
firebase deploy --only firestore:rules --project sistem-inventaris-aset
```
