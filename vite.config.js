import { defineConfig } from 'vite';
import { setupGameBackend } from './gameBackend.js';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        game: 'game.html'
      }
    }
  },
  plugins: [
    {
      name: 'game-backend',
      configureServer(server) {
        if (!server.httpServer) return;
        setupGameBackend(server.httpServer);

        // /jugar → game.html (igual que TpGramsci)
        server.middlewares.use((req, res, next) => {
          if (req.url === '/jugar' || req.url.startsWith('/jugar?')) {
            req.url = '/game.html' + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '');
          }
          next();
        });
      }
    }
  ]
});
