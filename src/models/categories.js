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

// Create a new category
const createCategory = async (categoryName) => {
  try {
    const query = `
      INSERT INTO categories (category_name)
      VALUES ($1)
      RETURNING category_id
    `;
    const result = await pool.query(query, [categoryName]);
    if (result.rows.length === 0) {
      throw new Error('Failed to create category');
    }
    return result.rows[0].category_id;
  } catch (error) {
    console.error('Error creating category:', error.message);
    throw error;
  }
};

// Update an existing category
const updateCategory = async (categoryId, categoryName) => {
  try {
    const query = `
      UPDATE categories
      SET category_name = $1
      WHERE category_id = $2
      RETURNING category_id
    `;
    const result = await pool.query(query, [categoryName, categoryId]);
    if (result.rows.length === 0) {
      throw new Error('Category not found');
    }
    return result.rows[0].category_id;
  } catch (error) {
    console.error('Error updating category:', error.message);
    throw error;
  }
};

// Assign a single category to a project
const assignCategoryToProject = async (categoryId, projectId) => {
  try {
    const query = `
      INSERT INTO project_categories (category_id, project_id)
      VALUES ($1, $2)
    `;
    await pool.query(query, [categoryId, projectId]);
  } catch (error) {
    console.error('Error assigning category to project:', error.message);
    throw error;
  }
};

// Update all category assignments for a project
const updateCategoryAssignments = async (projectId, categoryIds = []) => {
  try {
    const deleteQuery = `
      DELETE FROM project_categories
      WHERE project_id = $1
    `;
    await pool.query(deleteQuery, [projectId]);

    const normalizedIds = Array.isArray(categoryIds)
      ? categoryIds
      : categoryIds
      ? [categoryIds]
      : [];

    for (const categoryId of normalizedIds) {
      await assignCategoryToProject(categoryId, projectId);
    }
  } catch (error) {
    console.error('Error updating category assignments:', error.message);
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
  createCategory,
  updateCategory,
  assignCategoryToProject,
  updateCategoryAssignments,
};
export default getAllCategories;
