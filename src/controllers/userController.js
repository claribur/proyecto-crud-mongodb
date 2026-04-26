const userService = require('../services/userService');

const getAll = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const getById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const create = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const update = async (req, res) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    res.status(200).json(user);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const remove = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.status(200).json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

const login = async (req, res) => {
  try {
    const result = await userService.loginUser(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor' });
  }
};

module.exports = { getAll, getById, create, update, remove, login };
