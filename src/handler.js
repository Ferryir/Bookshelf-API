const { nanoid } = require('nanoid');
const daftarBuku = require('./books');

// Helper: buat respons dengan status code tertentu
const buatRespons = (h, objek, kode) => {
  const resp = h.response(objek);
  resp.code(kode);
  return resp;
};

// Helper: format ringkasan buku (hanya id, name, publisher)
const formatRingkasan = ({ id, name, publisher }) => ({ id, name, publisher });

/**
 * POST /books — Menyimpan buku baru
 */
const tambahBuku = (request, h) => {
  const {
    name, year, author, summary,
    publisher, pageCount, readPage, reading,
  } = request.payload;

  // Validasi: nama wajib diisi
  if (!name) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Gagal menambahkan buku. Mohon isi nama buku',
    }, 400);
  }

  // Validasi: readPage tidak boleh melebihi pageCount
  if (readPage > pageCount) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount',
    }, 400);
  }

  const id = nanoid(16);
  const finished = (pageCount === readPage);
  const waktuSekarang = new Date().toISOString();

  const bukuBaru = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt: waktuSekarang,
    updatedAt: waktuSekarang,
  };

  daftarBuku.push(bukuBaru);

  // Pastikan buku benar-benar tersimpan
  const tersimpan = daftarBuku.some((b) => b.id === id);

  if (tersimpan) {
    return buatRespons(h, {
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: { bookId: id },
    }, 201);
  }

  return buatRespons(h, {
    status: 'fail',
    message: 'Buku gagal ditambahkan',
  }, 500);
};

/**
 * GET /books — Mengambil seluruh buku (dengan opsional query filter)
 */
const ambilSemuaBuku = (request, h) => {
  const { name, reading, finished } = request.query;
  let hasilFilter = [...daftarBuku];

  // Filter berdasarkan nama (case-insensitive)
  if (name !== undefined) {
    const keyword = name.toLowerCase();
    hasilFilter = hasilFilter.filter(
      (buku) => buku.name.toLowerCase().includes(keyword),
    );
  }

  // Filter berdasarkan status sedang dibaca
  if (reading !== undefined) {
    const sedangDibaca = Number(reading) === 1;
    hasilFilter = hasilFilter.filter((buku) => buku.reading === sedangDibaca);
  }

  // Filter berdasarkan status selesai dibaca
  if (finished !== undefined) {
    const sudahSelesai = Number(finished) === 1;
    hasilFilter = hasilFilter.filter((buku) => buku.finished === sudahSelesai);
  }

  return buatRespons(h, {
    status: 'success',
    data: {
      books: hasilFilter.map(formatRingkasan),
    },
  }, 200);
};

/**
 * GET /books/{bookId} — Mengambil detail buku berdasarkan ID
 */
const ambilDetailBuku = (request, h) => {
  const { bookId } = request.params;
  const buku = daftarBuku.find((b) => b.id === bookId);

  if (!buku) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Buku tidak ditemukan',
    }, 404);
  }

  return buatRespons(h, {
    status: 'success',
    data: { book: buku },
  }, 200);
};

/**
 * PUT /books/{bookId} — Memperbarui data buku
 */
const perbaruiBuku = (request, h) => {
  const { bookId } = request.params;
  const {
    name, year, author, summary,
    publisher, pageCount, readPage, reading,
  } = request.payload;

  if (!name) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku',
    }, 400);
  }

  if (readPage > pageCount) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount',
    }, 400);
  }

  const posisi = daftarBuku.findIndex((b) => b.id === bookId);

  if (posisi === -1) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Gagal memperbarui buku. Id tidak ditemukan',
    }, 404);
  }

  daftarBuku[posisi] = {
    ...daftarBuku[posisi],
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
    finished: (pageCount === readPage),
    updatedAt: new Date().toISOString(),
  };

  return buatRespons(h, {
    status: 'success',
    message: 'Buku berhasil diperbarui',
  }, 200);
};

/**
 * DELETE /books/{bookId} — Menghapus buku berdasarkan ID
 */
const hapusBuku = (request, h) => {
  const { bookId } = request.params;
  const posisi = daftarBuku.findIndex((b) => b.id === bookId);

  if (posisi === -1) {
    return buatRespons(h, {
      status: 'fail',
      message: 'Buku gagal dihapus. Id tidak ditemukan',
    }, 404);
  }

  daftarBuku.splice(posisi, 1);

  return buatRespons(h, {
    status: 'success',
    message: 'Buku berhasil dihapus',
  }, 200);
};

module.exports = {
  tambahBuku,
  ambilSemuaBuku,
  ambilDetailBuku,
  perbaruiBuku,
  hapusBuku,
};
