import express from 'express';
import { showHomePage } from './index.js';
import {
  organizationValidation,
  showOrganizationsPage,
  showOrganizationDetailsPage,
  showNewOrganizationForm,
  processNewOrganizationForm,
  showEditOrganizationForm,
  processEditOrganizationForm,
} from './organizations.js';
import {
  projectValidation,
  showProjectsPage,
  showProjectDetailsPage,
  showNewProjectForm,
  processNewProjectForm,
  showEditProjectForm,
  processEditProjectForm,
  processAddVolunteer,
  processRemoveVolunteer,
} from './projects.js';
import {
  categoryValidation,
  showCategoriesPage,
  showCategoryDetailsPage,
  showNewCategoryForm,
  processNewCategoryForm,
  showEditCategoryForm,
  processEditCategoryForm,
} from './categories.js';
import {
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
} from './users.js';

const router = express.Router();

// Main page
router.get('/', showHomePage);

// Authentication & User routes
router.get('/register', showRegistrationForm);
router.post('/register', registrationValidation, processRegistrationForm);
router.get('/login', showLoginForm);
router.post('/login', loginValidation, processLoginForm);
router.get('/logout', processLogout);
router.get('/dashboard', requireLogin, showDashboard);
router.get('/users', requireLogin, requireRole('admin'), showUsersPage);

// Organizations
router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);
router.get(
  '/new-organization',
  requireLogin,
  requireRole('admin'),
  showNewOrganizationForm
);
router.post(
  '/new-organization',
  requireLogin,
  requireRole('admin'),
  organizationValidation,
  processNewOrganizationForm
);
router.get(
  '/edit-organization/:id',
  requireLogin,
  requireRole('admin'),
  showEditOrganizationForm
);
router.post(
  '/edit-organization/:id',
  requireLogin,
  requireRole('admin'),
  organizationValidation,
  processEditOrganizationForm
);

// Service Projects
router.get('/projects', showProjectsPage);
router.get('/project/:id', showProjectDetailsPage);
router.get('/project/:id/volunteer', requireLogin, processAddVolunteer);
router.get('/project/:id/unvolunteer', requireLogin, processRemoveVolunteer);
router.get(
  '/new-project',
  requireLogin,
  requireRole('admin'),
  showNewProjectForm
);
router.post(
  '/new-project',
  requireLogin,
  requireRole('admin'),
  projectValidation,
  processNewProjectForm
);
router.get(
  '/edit-project/:id',
  requireLogin,
  requireRole('admin'),
  showEditProjectForm
);
router.post(
  '/edit-project/:id',
  requireLogin,
  requireRole('admin'),
  projectValidation,
  processEditProjectForm
);

// Categories
router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);
router.get(
  '/new-category',
  requireLogin,
  requireRole('admin'),
  showNewCategoryForm
);
router.post(
  '/new-category',
  requireLogin,
  requireRole('admin'),
  categoryValidation,
  processNewCategoryForm
);
router.get(
  '/edit-category/:id',
  requireLogin,
  requireRole('admin'),
  showEditCategoryForm
);
router.post(
  '/edit-category/:id',
  requireLogin,
  requireRole('admin'),
  categoryValidation,
  processEditCategoryForm
);

export default router;
