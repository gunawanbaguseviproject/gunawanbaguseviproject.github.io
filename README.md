# CV. Bagus Evi Trans (`bagusevitrans.com`)

Website resmi **CV. Bagus Evi Trans** — Jasa Rental & Sewa Mobil Surabaya, Sidoarjo, dan seluruh Jawa Timur (Resmi Ber-PKP).

---

## Versi 1.0

- **Teknologi Utama**:
  - Static Site Generator **Jekyll** + **AMPHTML** (Accelerated Mobile Pages) untuk kecepatan akses di perangkat mobile.
  - **PWA & Service Worker** berbasis Workbox (`sw.js`, `manifest.json`) dan Google Analytics AMP (`amp-analytics`).
  - **Google Fonts & Ikon SVG** dengan CSS inline (`amp-custom`).
- **Fitur & Konten Awal**:
  - Halaman utama (`index.html`), Harga (`/harga/`), Testimoni (`/testimoni/`), Blog (`/blog/`), Tentang Kami (`/tentang-kami/`), Kontak Kami (`/kontak-kami/`), Kebijakan Privasi, Syarat & Ketentuan, serta 404.
  - Koleksi data awal: 16 kendaraan (`_data-product/`), 4 testimoni (`_data-client/`), slider desktop & mobile (`_data-slider-desktop/`, `_data-slider-mobile/`), dan 3 artikel blog (`_posts/`).
  - Pemesanan langsung via tombol WhatsApp, telepon, dan peta lokasi Google Maps (`amp-iframe`).
  - Schema JSON-LD dasar (`Corporation`, `AutoRental`, `WebSite`, `Product`, `BlogPosting`, `BreadcrumbList`).

---

## Versi 2.0 (Pembaruan Terakhir — Desember 2026)

- **Dashboard Admin Terbranding (`Adarent CMS`)**:
  - Integrasi **Sveltia CMS** di `/admin/` dengan branding **Adarent CMS Bagus Evi Trans** (logo `klikada-logo-lingkaran.png`) dan login menggunakan **GitHub Personal Access Token**.
  - Seluruh isi website dapat dikelola dari dashboard: pengaturan umum/logo/kontak (`_config.yml`), halaman statis, produk/armada (termasuk toggle **Hidden**, filter & urutkan harga), artikel blog (format **Markdown** agar ramah writer), testimoni, slider desktop & mobile, **Price List Per Range**, dan **FAQ**.
- **Price List Per Range Wilayah & Armada Terbaru**:
  - Tabel **Price List Sewa Kendaraan** interaktif (`amp-accordion`) untuk **Range 1 – Range 6** beserta aturan waktu sewa (`06.00 – 23.00 WIB`) dan keterangan lengkap di Beranda, `/harga/`, serta di setiap halaman kendaraan.
  - Penambahan **8 halaman armada baru** (`Innova Venturer`, `Innova Zenix G Hybrid`, `Innova Zenix Hybrid Q`, `HiAce Premio 10 Seat Luxury`, `Denza D9 EV`, `Alphard Hybrid`, `Mercedes-Benz Sprinter`, dan `Land Cruiser`), pengurutan produk dari **termurah ke termahal**, serta fitur **Filter Kategori Armada** berbasis `amp-bind` di `/harga/`.
  - 7 unit lama yang tidak ada di pricelist baru diset berstatus **Hidden** (terkontrol dari CMS dan dikecualikan dari tampilan & `sitemap.xml`).
- **Testimoni Google Maps, Kontak & Legal Terbaru**:
  - Penambahan **49 ulasan tertulis dari Google Maps** (total 53 testimoni) dengan permalink sesuai judul dan tanpa foto placeholder.
  - Penambahan **4 kontak WhatsApp resmi** di `/kontak-kami/` (`Gunawan` sebagai kontak utama, `Siti`, `Evi`, `Bagus`).
  - Pembaruan halaman **Syarat & Ketentuan** (berlaku **3 Oktober 2026**) serta **Kebijakan Privasi** berbahasa Indonesia.
- **Tampilan Grid Seragam, Optimasi Aset & Footer**:
  - Perbaikan tata letak menggunakan **CSS Grid** dengan ukuran card seragam dan gambar anti-stretch (`object-fit`) untuk card kendaraan (`.product-grid`), artikel blog (`.blog-grid` & `.post-cover`), serta testimoni (`.testimoni-grid`).
  - Optimasi `favicon.ico` dan konversi gambar armada ke **WebP**.
  - Copyright otomatis (`2021–tahun berjalan`) dan pembaruan logo Klikada (`klikada.com-logo.png`) yang proporsional di footer.
- **Modern Web & AI-Ready (Tetap 100% Valid AMPHTML)**:
  - Penambahan `/llms.txt` serta endpoint JSON dinamis (`/api/armada.json`, `/api/pricelist.json`, `/api/faq.json`) agar AI crawler/assistant dapat membaca data harga dan armada secara akurat.
  - Pembaruan JSON-LD `hasOfferCatalog` (`OfferCatalog` + `UnitPriceSpecification`), `FAQPage`, `sitemap.xml`, `robots.txt`, serta meta SEO di seluruh halaman.
  - Pembaruan Service Worker (`sw.js`) dengan strategi `NetworkFirst` untuk halaman HTML dan `StaleWhileRevalidate` untuk aset/API, serta `.gitignore` agar `_site/` tidak ikut ter-commit.
