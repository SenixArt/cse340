import pool from '../db.js';

const fallbackCategories = [
  { category_name: 'Environmental' },
  { category_name: 'Educational' },
  { category_name: 'Community Service' },
  { category_name: 'Health and Wellness' },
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

const getCategories = getAllCategories;

export { getAllCategories, getCategories };
export default getAllCategories;
