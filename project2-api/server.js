const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let informasiPerusahaan = [
  {
    id: 1,
    judul: "Rilis Koleksi Kapsul Musim Hujan: Ringan & Nyaman",
    kategori: "Koleksi Baru",
    tanggal: "14 November 2026",
    ringkasan: "Karsa Busana merilis lini pakaian harian berbahan breathable dan cepat kering untuk aktivitas padat.",
    konten: "Koleksi terbaru ini menghadirkan kemeja katun ringan, outer serbaguna, dan celana santai dengan potongan ergonomis agar tetap nyaman dipakai seharian saat cuaca tidak menentu."
  },
  {
    id: 2,
    judul: "Pembukaan Butik & Ruang Studio Baru di Bandung",
    kategori: "Gerai",
    tanggal: "20 November 2026",
    ringkasan: "Kunjungan langsung kini lebih mudah dengan hadirnya gerai konsep baru lengkap dengan area fitting luas.",
    konten: "Gerai baru ini menampilkan katalog lengkap koleksi reguler dan edisi terbatas, dilengkapi konsultasi padu-padan busana serta layanan penyesuaian ukuran ringan."
  },
  {
    id: 3,
    judul: "Program Tukar & Daur Ulang Tekstil Lokal",
    kategori: "Keberlanjutan",
    tanggal: "25 November 2026",
    ringkasan: "Pelanggan dapat menyetorkan pakaian layak pakai atau kain sisa untuk diolah bersama mitra pengrajin.",
    konten: "Melalui program ini, busana layak pakai disalurkan kembali melalui skema kurasi komunitas, sementara bahan tekstil yang tidak lagi terpakai diolah menjadi produk fungsional bernilai tambah."
  },
  {
    id: 4,
    judul: "Open Recruitment Tim Desain & Operasional Ritel",
    kategori: "Karier",
    tanggal: "29 November 2026",
    ringkasan: "Pembukaan posisi bagi talenta muda yang tertarik pada pengembangan produk fashion dan manajemen toko.",
    konten: "Kami membuka kesempatan bergabung bagi kandidat dengan ketertarikan pada tren busana, penyusunan katalog visual, serta pelayanan pelanggan yang ramah dan terstruktur."
  }
];

// Halaman cek API aktif
app.get("/", (req, res) => {
  res.json({
    pesan: "API Karsa Busana aktif",
    endpoints: {
      getAll: "GET /api/informasi",
      getById: "GET /api/informasi/:id",
      create: "POST /api/informasi",
      update: "PUT /api/informasi/:id",
      delete: "DELETE /api/informasi/:id"
    }
  });
});

// READ semua data
app.get("/api/informasi", (req, res) => {
  res.status(200).json({
    sukses: true,
    total: informasiPerusahaan.length,
    data: informasiPerusahaan
  });
});

// READ satu data berdasarkan ID
app.get("/api/informasi/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = informasiPerusahaan.find((d) => d.id === id);

  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Data tidak ditemukan" });
  }

  res.status(200).json({ sukses: true, data: item });
});

// CREATE data baru
app.post("/api/informasi", (req, res) => {
  const { judul, kategori, tanggal, ringkasan, konten } = req.body;

  if (!judul || !kategori) {
    return res.status(400).json({
      sukses: false,
      pesan: "Field judul dan kategori wajib diisi"
    });
  }

  const nextId =
    informasiPerusahaan.length > 0
      ? Math.max(...informasiPerusahaan.map((d) => d.id)) + 1
      : 1;

  const dataBaru = {
    id: nextId,
    judul,
    kategori,
    tanggal: tanggal || "30 November 2026",
    ringkasan: ringkasan || "",
    konten: konten || ""
  };

  informasiPerusahaan.push(dataBaru);
  res.status(201).json({
    sukses: true,
    pesan: "Data berhasil ditambahkan",
    data: dataBaru
  });
});

// UPDATE data berdasarkan ID
app.put("/api/informasi/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = informasiPerusahaan.findIndex((d) => d.id === id);

  if (index === -1) {
    return res.status(404).json({ sukses: false, pesan: "Data tidak ditemukan" });
  }

  const { judul, kategori, tanggal, ringkasan, konten } = req.body;
  const lama = informasiPerusahaan[index];

  informasiPerusahaan[index] = {
    ...lama,
    judul: judul !== undefined ? judul : lama.judul,
    kategori: kategori !== undefined ? kategori : lama.kategori,
    tanggal: tanggal !== undefined ? tanggal : lama.tanggal,
    ringkasan: ringkasan !== undefined ? ringkasan : lama.ringkasan,
    konten: konten !== undefined ? konten : lama.konten
  };

  res.status(200).json({
    sukses: true,
    pesan: "Data berhasil diperbarui",
    data: informasiPerusahaan[index]
  });
});

// DELETE data berdasarkan ID
app.delete("/api/informasi/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = informasiPerusahaan.findIndex((d) => d.id === id);

  if (index === -1) {
    return res.status(404).json({ sukses: false, pesan: "Data tidak ditemukan" });
  }

  const terhapus = informasiPerusahaan.splice(index, 1)[0];
  res.status(200).json({
    sukses: true,
    pesan: "Data berhasil dihapus",
    data: terhapus
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});