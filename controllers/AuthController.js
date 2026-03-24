const { User, Role } = require('../models'); // ✅ FIX
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// 🔹 Register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // 🔥 Assign default role (like Laravel)
    const role = await Role.findOne({ where: { name: 'user' } });
    if (role) {
      await user.addRole(role);
    }

    // Hide password (important)
    const userData = user.toJSON();
    delete userData.password;

    res.status(201).json(userData);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email },
      include: Role, // 🔥 include roles
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 🔥 Add roles inside token (like Laravel guards)
    const roles = user.Roles.map(r => r.name);

    const permissions = user.Roles.flatMap(r =>
      r.Permissions.map(p => p.name)
    );
    const token = jwt.sign(
      {
        id: user.id,
        roles: roles,
        permissions: permissions,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        roles,
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};