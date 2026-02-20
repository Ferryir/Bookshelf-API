const {
  tambahBuku,
  ambilSemuaBuku,
  ambilDetailBuku,
  perbaruiBuku,
  hapusBuku,
} = require('./handler');

const routes = [
  {
    method: 'POST',
    path: '/books',
    handler: tambahBuku,
  },
  {
    method: 'GET',
    path: '/books',
    handler: ambilSemuaBuku,
  },
  {
    method: 'GET',
    path: '/books/{bookId}',
    handler: ambilDetailBuku,
  },
  {
    method: 'PUT',
    path: '/books/{bookId}',
    handler: perbaruiBuku,
  },
  {
    method: 'DELETE',
    path: '/books/{bookId}',
    handler: hapusBuku,
  },
];

module.exports = routes;
