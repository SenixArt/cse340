import db from '../db.js';

const addVolunteer = async (userId, projectId) => {
  const query = `
    INSERT INTO project_volunteers (user_id, project_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, project_id) DO NOTHING
    RETURNING user_id, project_id, volunteered_at;
  `;
  const result = await db.query(query, [userId, projectId]);
  return result.rows[0] || null;
};

const removeVolunteer = async (userId, projectId) => {
  const query = `
    DELETE FROM project_volunteers
    WHERE user_id = $1 AND project_id = $2
    RETURNING user_id, project_id;
  `;
  const result = await db.query(query, [userId, projectId]);
  return result.rows[0] || null;
};

const isUserVolunteering = async (userId, projectId) => {
  const query = `
    SELECT 1
    FROM project_volunteers
    WHERE user_id = $1 AND project_id = $2;
  `;
  const result = await db.query(query, [userId, projectId]);
  return result.rows.length > 0;
};

const getVolunteeredProjectsByUserId = async (userId) => {
  const query = `
    SELECT
      p.project_id,
      p.title,
      p.description,
      p.location,
      p.date,
      p.organization_id,
      o.name AS organization_name
    FROM project_volunteers pv
    JOIN projects p ON pv.project_id = p.project_id
    JOIN organizations o ON p.organization_id = o.organization_id
    WHERE pv.user_id = $1
    ORDER BY p.date ASC;
  `;
  const result = await db.query(query, [userId]);
  return result.rows;
};

export {
  addVolunteer,
  removeVolunteer,
  isUserVolunteering,
  getVolunteeredProjectsByUserId,
};
