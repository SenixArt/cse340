import pool from '../db.js';

// Get all partner organizations
const getAllOrganizations = async () => {
  try {
    const query = `
      SELECT organization_id, name, description, contact_email, logo_filename
      FROM organizations
      ORDER BY name ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  } catch (error) {
    console.error('Error loading organizations:', error.message);
    throw error;
  }
};

// Get a single organization by ID
const getOrganizationDetails = async (organizationId) => {
  try {
    const query = `
      SELECT organization_id, name, description, contact_email, logo_filename
      FROM organizations
      WHERE organization_id = $1
    `;
    const result = await pool.query(query, [organizationId]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error loading organization details:', error.message);
    throw error;
  }
};

export { getAllOrganizations, getOrganizationDetails };
export default getAllOrganizations;
