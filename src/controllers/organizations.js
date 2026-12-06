import {
  getAllOrganizations,
  getOrganizationDetails,
} from '../models/organizations.js';
import { getProjectsByOrganizationId } from '../models/projects.js';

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

export { showOrganizationsPage, showOrganizationDetailsPage };
