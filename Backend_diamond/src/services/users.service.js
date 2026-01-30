const bcrypt = require("bcrypt");
const { User } = require("../models");

exports.createUser = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    throw new Error("User already exists");
  }

  const password_hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password_hash,
    role,
    is_active: true,
  });

  return user;
};

exports.getAllUsers = async () => {
  return User.findAll({
    attributes: ["id", "name", "email", "role", "is_active", "created_at"],
  });
};

exports.toggleUserStatus = async (userId, is_active) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  user.is_active = is_active;
  await user.save();

  return user;
};
