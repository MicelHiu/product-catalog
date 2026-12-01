# Product Catalog

Halaman katalog produk dengan filter dropdown berjenjang (Main Category → Sub-Category → Brand). Kondisi filter disimpan di URL.

## Teknologi

- React 19 dan Vite
- React Router DOM 7 (Data API: `createBrowserRouter` dan `loader`)
- Tailwind CSS 4
- Tanpa library state management atau form

## Menjalankan Proyek

```bash
npm install
npm run dev      # server development
npm run lint     # cek kode
npm run build    # build produksi
npm run preview  # pratinjau hasil build
```

## Struktur Folder

```text
src/
├── components/
│   ├── Breadcrumb.jsx    # navigasi breadcrumb
│   └── FilterBar.jsx     # tiga dropdown dan tombol Reset Filter
├── data/catalog.json     # data dummy
├── loaders/catalogLoader.js
├── pages/CatalogPages.jsx
├── index.css
└── main.jsx              # konfigurasi router
```

## Pendekatan

1. **URL sebagai sumber state.** Pilihan filter disimpan sebagai search params, misalnya `/?category=C1&subcategory=S1&brand=B1`. Filter tetap ada saat browser di-refresh, dan tidak perlu state tambahan.
2. **Pengolahan data di `loader`.** `catalogLoader` mensimulasikan jeda fetching 300 ms, membaca search params, menentukan isi tiap dropdown, lalu menyaring produk.
3. **Validasi berjenjang.** Sub-category hanya diterima jika sesuai category, dan brand hanya diterima jika sesuai sub-category. Nilai URL yang tidak cocok diabaikan.
4. **Dropdown berjenjang.** Sub-Category dan Brand nonaktif sampai induknya dipilih. Saat induk berubah, parameter anaknya dihapus dari URL.
5. **Status loading.** Dengan `useNavigation`, dropdown menampilkan pilihan tujuan dan dinonaktifkan selama loader berjalan.
6. **Breadcrumb dan daftar produk.** Keduanya dibaca dari hasil loader, sehingga selalu sesuai dengan filter. Tiap tingkat breadcrumb bisa diklik untuk kembali ke filter tersebut.
7. **Reset Filter.** Mengosongkan search params sehingga semua produk tampil kembali.
