import pool from '../db.js';

const getAllProjects = async () => {
  const query = `
    SELECT
      p.project_id,
      p.organization_id,
      p.title,
      p.description,
      p.location,
      p.date,
      p.image_filename,
      o.name AS organization_name
    FROM projects p
    JOIN organizations o ON p.organization_id = o.organization_id
    ORDER BY p.date ASC
  `;
  const result = await pool.query(query);
  return result.rows;
};

export { getAllProjects };
export default getAllProjects;
