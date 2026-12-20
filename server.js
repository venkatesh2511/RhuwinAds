import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// GoDaddy assigned port
const port = process.env.PORT || 3000;

// Serve Vite production build
app.use(express.static(path.join(__dirname, 'dist')));

// Support React routing
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Start server
app.listen(port, '0.0.0.0', () => {
    console.log(`RhuwinAds running on port ${port}`);
});