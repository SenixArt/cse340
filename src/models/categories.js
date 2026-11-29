import pool from '../db.js';

const fallbackCategories = [
  { category_id: 1, categoryName: 'Environmental', image: '/images/category-default.png' },
  { category_id: 2, categoryName: 'Educational', image: '/images/category-default.png' },
  { category_id: 3, categoryName: 'Community Service', image: '/images/category-default.png' },
  { category_id: 4, categoryName: 'Health and Wellness', image: '/images/category-default.png' }
];

const getCategories = async () => {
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
};

export { getCategories };
