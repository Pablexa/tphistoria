import express from 'express';
import { createServer } from 'http';
import { setupGameBackend } from './gameBackend.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// /jugar → game.html
app.get('/jugar', (req, res) => res.sendFile(path.join(distPath, 'game.html')));
app.get('/jugar/', (req, res) => res.sendFile(path.join(distPath, 'game.html')));

// Fallback → index.html
// Usar app.use en lugar de app.get('*') — Express v5 no acepta wildcard '*'
app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

setupGameBackend(httpServer);

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
});
