import pool from '../db.js';

// Get all categories
const getAllCategories = async () => {
  try {
    const query = `
      SELECT category_id, category_name
      FROM categories
      ORDER BY category_name ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  } catch (error) {
    console.error('Error loading categories:', error.message);
    throw error;
  }
};

// Get a single category by ID
const getCategoryById = async (categoryId) => {
  try {
    const query = `
      SELECT category_id, category_name
      FROM categories
      WHERE category_id = $1
    `;
    const result = await pool.query(query, [categoryId]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error loading category by id:', error.message);
    throw error;
  }
};

// Get all categories for a given project
const getCategoriesByProjectId = async (projectId) => {
  try {
    const query = `
      SELECT c.category_id, c.category_name
      FROM categories c
      JOIN project_categories pc ON c.category_id = pc.category_id
      WHERE pc.project_id = $1
      ORDER BY c.category_name ASC
    `;
    const result = await pool.query(query, [projectId]);
    return result.rows;
  } catch (error) {
    console.error('Error loading categories by project id:', error.message);
    throw error;
  }
};

// Get all projects in a given category
const getProjectsByCategoryId = async (categoryId) => {
  try {
    const query = `
      SELECT p.*
      FROM projects p
      JOIN project_categories pc ON p.project_id = pc.project_id
      WHERE pc.category_id = $1
      ORDER BY p.project_id ASC
    `;
    const result = await pool.query(query, [categoryId]);
    return result.rows;
  } catch (error) {
    console.error('Error loading projects by category id:', error.message);
    throw error;
  }
};

const getCategories = getAllCategories;

export {
  getAllCategories,
  getCategories,
  getCategoryById,
  getCategoriesByProjectId,
  getProjectsByCategoryId,
};
export default getAllCategories;
