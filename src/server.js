const Hapi = require('@hapi/hapi');
const routes = require('./routes');

const PORT = 9000;
const HOST = 'localhost';

const mulaiServer = async () => {
  const server = Hapi.server({
    port: PORT,
    host: HOST,
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  server.route(routes);
  await server.start();

  console.log(`Bookshelf API berjalan pada ${server.info.uri}`);
};

mulaiServer();
