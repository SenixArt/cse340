import db from '../db.js';

const fallbackCategories = [
  {
    category_id: 1,
    name: 'Environmental',
    image: '/images/category-default.png'
  },
  {
    category_id: 2,
    name: 'Educational',
    image: '/images/category-default.png'
  },
  {
    category_id: 3,
    name: 'Community Service',
    image: '/images/category-default.png'
  },
  {
    category_id: 4,
    name: 'Health and Wellness',
    image: '/images/category-default.png'
  }
];

const getAllCategories = async () => {
  try {
    const query = `
      SELECT category_id, name
      FROM public.categories
      ORDER BY name;
    `;
    const result = await db.query(query);
    if (result.rows && result.rows.length > 0) {
      return result.rows;
    }
    return fallbackCategories;
  } catch (error) {
    console.error('Error fetching categories from DB, using fallback:', error.message);
    return fallbackCategories;
  }
};

export { getAllCategories };
