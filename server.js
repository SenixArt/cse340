import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllOrganizations } from './src/models/organizations.js';
import { getAllProjects } from './src/models/projects.js';
import { getAllCategories } from './src/models/categories.js';
import categoriesRoute from './src/routes/categoriesRoute.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// EJS template engine and static files
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', async (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/organizations', async (req, res, next) => {
  try {
    const organizations = await getAllOrganizations();
    res.render('organizations', { title: 'Partner Organizations', organizations });
  } catch (error) {
    next(error);
  }
});

app.get('/projects', async (req, res, next) => {
  try {
    const projects = await getAllProjects();
    res.render('projects', { title: 'Service Projects', projects });
  } catch (error) {
    next(error);
  }
});

app.get('/categories', async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    res.render('categories', { title: 'Project Categories', categories });
  } catch (error) {
    next(error);
  }
});

// Additional category routes (e.g., /category/:id)
app.use('/', categoriesRoute);

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

// 500 error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res
    .status(err.status || 500)
    .send(err.status === 404 ? 'Not Found' : 'Internal Server Error');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
