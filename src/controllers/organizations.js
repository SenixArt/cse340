import { body, validationResult } from 'express-validator';
import {
  getAllOrganizations,
  getOrganizationDetails,
  createOrganization,
  updateOrganization,
} from '../models/organizations.js';
import { getProjectsByOrganizationId } from '../models/projects.js';

const organizationValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Organization name is required.')
    .isLength({ min: 3, max: 150 })
    .withMessage('Organization name must be between 3 and 150 characters.'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Organization description is required.')
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters.'),
  body('contactEmail')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid contact email.')
    .normalizeEmail(),
];

const showOrganizationsPage = async (req, res, next) => {
  try {
    const organizations = await getAllOrganizations();
    res.render('organizations', {
      title: 'Partner Organizations',
      organizations,
    });
  } catch (error) {
    next(error);
  }
};

const showOrganizationDetailsPage = async (req, res, next) => {
  try {
    const organizationId = Number(req.params.id);
    if (!Number.isInteger(organizationId) || organizationId <= 0) {
      const err = new Error('Organization not found');
      err.status = 404;
      return next(err);
    }

    const organizationDetails = await getOrganizationDetails(organizationId);
    if (!organizationDetails) {
      const err = new Error('Organization not found');
      err.status = 404;
      return next(err);
    }

    const projects = await getProjectsByOrganizationId(organizationId);

    res.render('organization', {
      title: organizationDetails.name,
      organizationDetails,
      projects,
    });
  } catch (error) {
    next(error);
  }
};

const showNewOrganizationForm = (req, res) => {
  res.render('new-organization', {
    title: 'Add New Organization',
  });
};

const processNewOrganizationForm = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    errors.array().forEach((err) => req.flash('error', err.msg));
    return res.redirect('/new-organization');
  }

  try {
    const { name, description, contactEmail } = req.body;
    const logoFilename = 'placeholder-logo.png';
    const organizationId = await createOrganization(
      name,
      description,
      contactEmail,
      logoFilename
    );
    req.flash('success', 'Organization added successfully!');
    return res.redirect(`/organization/${organizationId}`);
  } catch (error) {
    next(error);
  }
};

const showEditOrganizationForm = async (req, res, next) => {
  try {
    const organizationId = Number(req.params.id);
    const organizationDetails = await getOrganizationDetails(organizationId);
    if (!organizationDetails) {
      const err = new Error('Organization not found');
      err.status = 404;
      return next(err);
    }

    res.render('edit-organization', {
      title: 'Edit Organization',
      organizationDetails,
    });
  } catch (error) {
    next(error);
  }
};

const processEditOrganizationForm = async (req, res, next) => {
  const organizationId = Number(req.params.id);
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    errors.array().forEach((err) => req.flash('error', err.msg));
    return res.redirect(`/edit-organization/${organizationId}`);
  }

  try {
    const { name, description, contactEmail, logoFilename } = req.body;
    await updateOrganization(
      organizationId,
      name,
      description,
      contactEmail,
      logoFilename || 'placeholder-logo.png'
    );
    req.flash('success', 'Organization updated successfully!');
    return res.redirect(`/organization/${organizationId}`);
  } catch (error) {
    next(error);
  }
};

export {
  organizationValidation,
  showOrganizationsPage,
  showOrganizationDetailsPage,
  showNewOrganizationForm,
  processNewOrganizationForm,
  showEditOrganizationForm,
  processEditOrganizationForm,
};
