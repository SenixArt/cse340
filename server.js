import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import categoriesRoute from './src/routes/categoriesRoute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuración de Motor de Plantillas EJS y archivos estáticos
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas con sintaxis de flecha y async/await
app.get('/', async (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/organizations', async (req, res) => {
  res.render('organizations', { title: 'Organizations' });
});

app.get('/projects', async (req, res) => {
  res.render('projects', { title: 'Service Projects' });
});

// Rutas de categorías (/categories y /category/:id) delegadas a MVC
app.use('/', categoriesRoute);

// Manejador de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

// Manejador global de errores (500)
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).send(err.status === 404 ? 'Not Found' : 'Internal Server Error');
});

// Inicio del servidor
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
