import {
  getAllCategories,
  getCategoryById,
  getProjectsByCategoryId,
} from '../models/categories.js';

export const categoriesList = async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    res.render('categories', {
      title: 'Service Project Categories',
      categories,
    });
  } catch (error) {
    next(error);
  }
};

export const categoryDetail = async (req, res, next) => {
  try {
    const categoryId = Number(req.params.id);
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      const err = new Error('Invalid category ID');
      err.status = 404;
      return next(err);
    }

    const category = await getCategoryById(categoryId);
    if (!category) {
      const err = new Error('Category not found');
      err.status = 404;
      return next(err);
    }

    const projects = await getProjectsByCategoryId(categoryId);

    res.render('category-detail', {
      title: category.category_name,
      category,
      projects,
    });
  } catch (error) {
    next(error);
  }
};
