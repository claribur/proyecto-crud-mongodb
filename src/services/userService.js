const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

const getAllUsers = async () => {
  return await User.find().select('-password');
};

const getUserById = async (id) => {
  const user = await User.findById(id).select('-password');
  if (!user) throw { status: 404, message: 'Usuario no encontrado' };
  return user;
};

const createUser = async (data) => {
  const existing = await User.findOne({ email: data.email });
  if (existing) throw { status: 400, message: 'El email ya está registrado' };
  const user = new User(data);
  await user.save();
  const { password, ...userWithoutPassword } = user.toObject();
  return userWithoutPassword;
};

const updateUser = async (id, data) => {
  // Si se actualiza la contraseña, re-hashear mediante el modelo
  if (data.password) {
    const user = await User.findById(id);
    if (!user) throw { status: 404, message: 'Usuario no encontrado' };
    user.name = data.name || user.name;
    user.email = data.email || user.email;
    user.password = data.password;
    await user.save();
    const { password, ...userWithoutPassword } = user.toObject();
    return userWithoutPassword;
  }

  const user = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).select('-password');
  if (!user) throw { status: 404, message: 'Usuario no encontrado' };
  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id).select('-password');
  if (!user) throw { status: 404, message: 'Usuario no encontrado' };
  return user;
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw { status: 401, message: 'Credenciales inválidas' };

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw { status: 401, message: 'Credenciales inválidas' };

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { token, user: { id: user._id, name: user.name, email: user.email } };
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
};
