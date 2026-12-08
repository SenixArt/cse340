import { body, validationResult } from 'express-validator';
import {
  getAllCategories,
  getCategoryById,
  getProjectsByCategoryId,
  createCategory,
  updateCategory,
} from '../models/categories.js';

const categoryValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required.')
    .isLength({ min: 3, max: 100 })
    .withMessage('Category name must be between 3 and 100 characters.'),
];

const showCategoriesPage = async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    res.render('categories', {
      title: 'Service Categories',
      categories,
    });
  } catch (error) {
    next(error);
  }
};

const showCategoryDetailsPage = async (req, res, next) => {
  try {
    const categoryId = Number(req.params.id);
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      const err = new Error('Category not found');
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

    res.render('category', {
      title: category.category_name,
      category,
      projects,
    });
  } catch (error) {
    next(error);
  }
};

const showNewCategoryForm = async (req, res, next) => {
  try {
    res.render('new-category', {
      title: 'Add New Category',
    });
  } catch (error) {
    next(error);
  }
};

const processNewCategoryForm = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      errors.array().forEach((error) => {
        req.flash('error', error.msg);
      });
      return res.redirect('/new-category');
    }

    const { name } = req.body;
    const newCategoryId = await createCategory(name);

    req.flash('success', 'Category created successfully!');
    res.redirect(`/category/${newCategoryId}`);
  } catch (error) {
    next(error);
  }
};

const showEditCategoryForm = async (req, res, next) => {
  try {
    const categoryId = Number(req.params.id);
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      const err = new Error('Category not found');
      err.status = 404;
      return next(err);
    }

    const category = await getCategoryById(categoryId);
    if (!category) {
      const err = new Error('Category not found');
      err.status = 404;
      return next(err);
    }

    res.render('edit-category', {
      title: 'Edit Category',
      category,
    });
  } catch (error) {
    next(error);
  }
};

const processEditCategoryForm = async (req, res, next) => {
  try {
    const categoryId = Number(req.params.id);
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      const err = new Error('Category not found');
      err.status = 404;
      return next(err);
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      errors.array().forEach((error) => {
        req.flash('error', error.msg);
      });
      return res.redirect(`/edit-category/${categoryId}`);
    }

    const { name } = req.body;
    await updateCategory(categoryId, name);

    req.flash('success', 'Category updated successfully!');
    res.redirect(`/category/${categoryId}`);
  } catch (error) {
    next(error);
  }
};

export {
  categoryValidation,
  showCategoriesPage,
  showCategoryDetailsPage,
  showNewCategoryForm,
  processNewCategoryForm,
  showEditCategoryForm,
  processEditCategoryForm,
};
