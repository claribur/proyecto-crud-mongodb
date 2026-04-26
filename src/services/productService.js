const Product = require('../models/productModel');

const getAllProducts = async () => {
  return await Product.find().populate('category', 'name description');
};

const getProductById = async (id) => {
  const product = await Product.findById(id).populate('category', 'name description');
  if (!product) throw { status: 404, message: 'Producto no encontrado' };
  return product;
};

const createProduct = async (data) => {
  const product = new Product(data);
  return await (await product.save()).populate('category', 'name description');
};

const updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).populate('category', 'name description');
  if (!product) throw { status: 404, message: 'Producto no encontrado' };
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw { status: 404, message: 'Producto no encontrado' };
  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
