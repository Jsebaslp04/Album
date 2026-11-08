import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-and-copy-assets',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url.split('?')[0];
          const cleanPath = decodeURI(rawUrl).replace(/^\//, '');
          const localFilePath = path.resolve(process.cwd(), cleanPath);

          if (fs.existsSync(localFilePath) && fs.statSync(localFilePath).isFile()) {
            const ext = path.extname(localFilePath).toLowerCase();
            const mimeTypes = {
              '.mp3': 'audio/mpeg',
              '.wav': 'audio/wav',
              '.jpeg': 'image/jpeg',
              '.jpg': 'image/jpeg',
              '.png': 'image/png',
              '.svg': 'image/svg+xml'
            };
            if (mimeTypes[ext]) {
              res.setHeader('Content-Type', mimeTypes[ext]);
              res.setHeader('Access-Control-Allow-Origin', '*');
              return fs.createReadStream(localFilePath).pipe(res);
            }
          }
          next();
        });
      },
      closeBundle() {
        const distDir = path.resolve(process.cwd(), 'dist');
        if (fs.existsSync(distDir)) {
          const cancionesDist = path.join(distDir, 'Canciones');
          fs.cpSync(path.resolve(process.cwd(), 'Canciones'), cancionesDist, { recursive: true });
          const imgSource = path.resolve(process.cwd(), 'Gemini_Generated_Image_6bfiq46bfiq46bfi.jpeg');
          if (fs.existsSync(imgSource)) {
            fs.copyFileSync(imgSource, path.join(distDir, 'Gemini_Generated_Image_6bfiq46bfiq46bfi.jpeg'));
          }
          const photoSource = path.resolve(process.cwd(), 'foto_pareja.jpg');
          if (fs.existsSync(photoSource)) {
            fs.copyFileSync(photoSource, path.join(distDir, 'foto_pareja.jpg'));
          }
          const faviconSource = path.resolve(process.cwd(), 'favicon.svg');
          if (fs.existsSync(faviconSource)) {
            fs.copyFileSync(faviconSource, path.join(distDir, 'favicon.svg'));
          }
        }
      }
    }
  ],
  server: {
    port: 3000,
    open: true
  }
});
