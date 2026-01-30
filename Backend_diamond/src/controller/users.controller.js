const usersService = require("../services/users.service");

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const user = await usersService.createUser({
      name,
      email,
      password,
      role,
    });

    res.status(201).json({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await usersService.getAllUsers();
  res.json(users);
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { is_active } = req.body;

    const user = await usersService.toggleUserStatus(
      req.params.id,
      is_active
    );

    res.json({
      id: user.id,
      is_active: user.is_active,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
