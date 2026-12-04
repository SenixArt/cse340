import pool from '../db.js';

const fallbackCategories = [
  { category_id: 1, category_name: 'Environmental' },
  { category_id: 2, category_name: 'Educational' },
  { category_id: 3, category_name: 'Community Service' },
  { category_id: 4, category_name: 'Health and Wellness' },
];

const getAllCategories = async () => {
  try {
    const query = 'SELECT * FROM categories ORDER BY category_name';
    const result = await pool.query(query);
    return result.rows.length > 0 ? result.rows : fallbackCategories;
  } catch (error) {
    console.error('Error loading categories:', error.message);
    return fallbackCategories;
  }
};

// 1. Obtener una categoría por su ID
const getCategoryById = async (categoryId) => {
  try {
    const query = 'SELECT * FROM categories WHERE category_id = $1';
    const result = await pool.query(query, [categoryId]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error loading category by id:', error.message);
    throw error;
  }
};

// 2. Obtener todas las categorías de un proyecto dado
const getCategoriesByProjectId = async (projectId) => {
  try {
    const query = `
      SELECT c.category_id, c.category_name
      FROM categories c
      JOIN project_categories pc ON c.category_id = pc.category_id
      WHERE pc.project_id = $1
      ORDER BY c.category_name
    `;
    const result = await pool.query(query, [projectId]);
    return result.rows;
  } catch (error) {
    console.error('Error loading categories by project id:', error.message);
    throw error;
  }
};

// 3. Obtener todos los proyectos de una categoría dada
const getProjectsByCategoryId = async (categoryId) => {
  try {
    const query = `
      SELECT p.*
      FROM projects p
      JOIN project_categories pc ON p.project_id = pc.project_id
      WHERE pc.category_id = $1
      ORDER BY p.project_id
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
