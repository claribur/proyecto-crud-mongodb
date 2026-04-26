const productService = require('../services/productService');

const getAll = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const getById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.status(200).json(product);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const create = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const update = async (req, res) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const remove = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(200).json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

module.exports = { getAll, getById, create, update, remove };
