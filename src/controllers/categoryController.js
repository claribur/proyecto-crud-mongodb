const categoryService = require('../services/categoryService');

const getAll = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const getById = async (req, res) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    res.status(200).json(category);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const create = async (req, res) => {
  try {
    const category = await categoryService.createCategory(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const update = async (req, res) => {
  try {
    const category = await categoryService.updateCategory(req.params.id, req.body);
    res.status(200).json(category);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const remove = async (req, res) => {
  try {
    await categoryService.deleteCategory(req.params.id);
    res.status(200).json({ message: 'Categoría eliminada correctamente' });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

module.exports = { getAll, getById, create, update, remove };
