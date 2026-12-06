import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import router from './src/controllers/routes.js';
import { handleNotFound, handleServerError } from './src/controllers/errors.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// EJS template engine and static files
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Expose NODE_ENV to views
app.use((req, res, next) => {
  res.locals.NODE_ENV = process.env.NODE_ENV || 'production';
  next();
});

// MVC routes
app.use('/', router);

// 404 and 500 error handlers
app.use(handleNotFound);
app.use(handleServerError);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
