import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';
import flashMiddleware from './src/middleware/flash.js';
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

// Session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'cse340-dev-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
    },
  })
);

// Flash messages middleware
app.use(flashMiddleware);

// Expose environment and authentication state to all views
app.use((req, res, next) => {
  res.locals.NODE_ENV = process.env.NODE_ENV || 'production';
  res.locals.isLoggedIn = Boolean(req.session && req.session.user);
  res.locals.user = req.session?.user || null;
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
