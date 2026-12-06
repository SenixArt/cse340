import pool from '../db.js';

// Get all service projects with partner organization name
const getAllProjects = async () => {
  try {
    const query = `
      SELECT p.project_id, p.organization_id, p.title, p.description, p.location, p.date, p.image_filename,
             o.name AS organization_name
      FROM projects p
      JOIN organizations o ON p.organization_id = o.organization_id
      ORDER BY p.date ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  } catch (error) {
    console.error('Error loading projects:', error.message);
    throw error;
  }
};

// Get the next N upcoming service projects (falls back to earliest N if seed dates are in the past)
const getUpcomingProjects = async (numberOfProjects = 5) => {
  try {
    const upcomingQuery = `
      SELECT p.project_id, p.organization_id, p.title, p.description, p.location, p.date, p.image_filename,
             o.name AS organization_name
      FROM projects p
      JOIN organizations o ON p.organization_id = o.organization_id
      WHERE p.date >= CURRENT_DATE
      ORDER BY p.date ASC
      LIMIT $1
    `;
    const result = await pool.query(upcomingQuery, [numberOfProjects]);
    if (result.rows.length > 0) {
      return result.rows;
    }

    const fallbackQuery = `
      SELECT p.project_id, p.organization_id, p.title, p.description, p.location, p.date, p.image_filename,
             o.name AS organization_name
      FROM projects p
      JOIN organizations o ON p.organization_id = o.organization_id
      ORDER BY p.date ASC
      LIMIT $1
    `;
    const fallbackResult = await pool.query(fallbackQuery, [numberOfProjects]);
    return fallbackResult.rows;
  } catch (error) {
    console.error('Error loading upcoming projects:', error.message);
    throw error;
  }
};

// Get all service projects for a specific organization
const getProjectsByOrganizationId = async (organizationId) => {
  try {
    const query = `
      SELECT p.project_id, p.organization_id, p.title, p.description, p.location, p.date, p.image_filename,
             o.name AS organization_name
      FROM projects p
      JOIN organizations o ON p.organization_id = o.organization_id
      WHERE p.organization_id = $1
      ORDER BY p.date ASC
    `;
    const result = await pool.query(query, [organizationId]);
    return result.rows;
  } catch (error) {
    console.error('Error loading projects by organization id:', error.message);
    throw error;
  }
};

// Get a single service project by ID with partner organization name
const getProjectDetails = async (projectId) => {
  try {
    const query = `
      SELECT p.project_id, p.organization_id, p.title, p.description, p.location, p.date, p.image_filename,
             o.name AS organization_name
      FROM projects p
      JOIN organizations o ON p.organization_id = o.organization_id
      WHERE p.project_id = $1
    `;
    const result = await pool.query(query, [projectId]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error loading project details:', error.message);
    throw error;
  }
};

export {
  getAllProjects,
  getUpcomingProjects,
  getProjectsByOrganizationId,
  getProjectDetails,
};
export default getAllProjects;
