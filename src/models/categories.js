import pool from '../db.js';

const fallbackCategories = [
  { category_id: 1, category_name: 'Environmental', image: '/images/category-default.png' },
  { category_id: 2, category_name: 'Educational', image: '/images/category-default.png' },
  { category_id: 3, category_name: 'Community Service', image: '/images/category-default.png' },
  { category_id: 4, category_name: 'Health and Wellness', image: '/images/category-default.png' }
];

export async function getCategories() {
  try {
    const sql = 'SELECT * FROM categories ORDER BY category_name';
    const result = await pool.query(sql);
    if (result.rows && result.rows.length > 0) {
      return result.rows;
    }
    return fallbackCategories;
  } catch (error) {
    console.error('Error fetching categories, using fallback:', error.message);
    return fallbackCategories;
  }
}
