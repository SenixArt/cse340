import db from './db.js';

const getUpcomingProjects = async (limit) => {
  const query = `
    SELECT p.project_id, p.title, p.description, p.location, p.date,
           p.organization_id, o.name AS organization_name
    FROM projects p
    JOIN organizations o ON p.organization_id = o.organization_id
    ORDER BY p.date ASC
    LIMIT $1;
  `;
  const result = await db.query(query, [limit]);
  return result.rows;
};

const getProjectDetails = async (projectId) => {
  const query = `
    SELECT p.project_id, p.title, p.description, p.location, p.date,
           p.organization_id, o.name AS organization_name
    FROM projects p
    JOIN organizations o ON p.organization_id = o.organization_id
    WHERE p.project_id = $1;
  `;
  const result = await db.query(query, [projectId]);
  return result.rows[0] || null;
};

const getProjectsByOrganizationId = async (organizationId) => {
  const query = `
    SELECT project_id, title, description, location, date, organization_id
    FROM projects
    WHERE organization_id = $1
    ORDER BY date ASC;
  `;
  const result = await db.query(query, [organizationId]);
  return result.rows;
};

const createProject = async (title, description, location, date, organizationId) => {
  const query = `
    INSERT INTO projects (title, description, location, date, organization_id)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING project_id;
  `;
  const result = await db.query(query, [
    title,
    description,
    location,
    date,
    organizationId,
  ]);
  return result.rows[0].project_id;
};

const updateProject = async (
  projectId,
  title,
  description,
  location,
  date,
  organizationId
) => {
  const query = `
    UPDATE projects
    SET title = $1, description = $2, location = $3, date = $4, organization_id = $5
    WHERE project_id = $6
    RETURNING project_id;
  `;
  const result = await db.query(query, [
    title,
    description,
    location,
    date,
    organizationId,
    projectId,
  ]);
  return result.rows[0];
};

export {
  getUpcomingProjects,
  getProjectDetails,
  getProjectsByOrganizationId,
  createProject,
  updateProject,
};
