import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import {
  createUser,
  findUserByEmail,
  authenticateUser,
  getAllUsers,
} from '../models/users.js';
import { getVolunteeredProjectsByUserId } from '../models/volunteers.js';

const registrationValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters.'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long.'),
];

const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required.'),
];

const requireLogin = (req, res, next) => {
  if (!req.session || !req.session.user) {
    req.flash('error', 'You must be logged in to access that page.');
    return res.redirect('/login');
  }
  next();
};

const requireRole = (roleName) => {
  return (req, res, next) => {
    if (!req.session || !req.session.user) {
      req.flash('error', 'You must be logged in to access that page.');
      return res.redirect('/login');
    }

    if (req.session.user.role_name !== roleName) {
      req.flash('error', 'You do not have permission to access that page.');
      return res.redirect('/dashboard');
    }

    next();
  };
};

const showRegistrationForm = (req, res) => {
  res.render('register', {
    title: 'Register',
    name: '',
    email: '',
  });
};

const processRegistrationForm = async (req, res, next) => {
  const errors = validationResult(req);
  const { name, email, password } = req.body;

  if (!errors.isEmpty()) {
    errors.array().forEach((err) => req.flash('error', err.msg));
    return res.status(400).render('register', {
      title: 'Register',
      name,
      email,
    });
  }

  try {
    const existingUser = await findUserByEmail(email.toLowerCase());
    if (existingUser) {
      req.flash('error', 'An account with that email already exists.');
      return res.status(409).render('register', {
        title: 'Register',
        name,
        email,
      });
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    await createUser(name, email.toLowerCase(), passwordHash);

    req.flash('success', 'Registration successful! Please log in.');
    return res.redirect('/login');
  } catch (error) {
    next(error);
  }
};

const showLoginForm = (req, res) => {
  res.render('login', {
    title: 'Login',
    email: '',
  });
};

const processLoginForm = async (req, res, next) => {
  const errors = validationResult(req);
  const { email, password } = req.body;

  if (!errors.isEmpty()) {
    errors.array().forEach((err) => req.flash('error', err.msg));
    return res.status(400).render('login', {
      title: 'Login',
      email,
    });
  }

  try {
    const user = await authenticateUser(email.toLowerCase(), password);
    if (!user) {
      req.flash('error', 'Invalid email or password.');
      return res.status(401).render('login', {
        title: 'Login',
        email,
      });
    }

    req.session.user = user;
    req.flash('success', `Welcome back, ${user.name}!`);
    return res.redirect('/dashboard');
  } catch (error) {
    next(error);
  }
};

const processLogout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }
    res.clearCookie('connect.sid');
    return res.redirect('/');
  });
};

const showDashboard = async (req, res, next) => {
  try {
    const user = req.session.user;
    const userId = user.user_id || user.id;
    const volunteeredProjects = await getVolunteeredProjectsByUserId(userId);

    res.render('dashboard', {
      title: 'Dashboard',
      name: user.name,
      email: user.email,
      user,
      volunteeredProjects,
    });
  } catch (error) {
    next(error);
  }
};

const showUsersPage = async (req, res, next) => {
  try {
    const users = await getAllUsers();
    res.render('users', {
      title: 'Registered Users',
      users,
    });
  } catch (error) {
    next(error);
  }
};

export {
  registrationValidation,
  loginValidation,
  requireLogin,
  requireRole,
  showRegistrationForm,
  processRegistrationForm,
  showLoginForm,
  processLoginForm,
  processLogout,
  showDashboard,
  showUsersPage,
};
