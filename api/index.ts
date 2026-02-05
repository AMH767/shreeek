import express from 'express';
import { registerRoutes } from '../server/routes';
import { createServer } from 'http';
import path from 'path';
import fs from 'fs';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const httpServer = createServer(app);

// Initialize routes and handle static files
(async () => {
  await registerRoutes(httpServer, app);

  // Serve static files from the build directory
  const distPath = path.resolve(process.cwd(), 'dist', 'public');
  
  app.use(express.static(distPath));

  // Catch-all route for SPA
  app.get('*', (req, res) => {
    // Only handle if it's not an API route
    if (!req.path.startsWith('/api')) {
      const indexPath = path.resolve(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        // Fallback if build hasn't happened or is in wrong place
        res.status(404).send('Not Found - Build directory might be missing');
      }
    }
  });
})();

export default app;
