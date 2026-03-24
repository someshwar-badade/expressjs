const { Role } = require('../models');
const { Op } = require('sequelize');
const slugify = require('slugify');


exports.index = async (req, res) => {
  try {
    

    const roles = await Role.findAll({
      order: [['name', 'ASC']],
    });

    res.json({
      status: true,
      data: roles,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};

exports.store = async (req, res) => {
  try {
    const { name } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Name is required",
      });
    }

    // Unique check
    const exists = await Role.findOne({ where: { name } });
    if (exists) {
      return res.status(400).json({
        status: false,
        message: "Name already exists",
      });
    }

    const role = await Role.create({
      name
    });

    res.status(201).json({
      status: true,
      message: "Role created successfully",
      data: role,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};


exports.show = async (req, res) => {
  try {
    const { id } = req.params;

    const role = await Role.findByPk(id);

    if (!role) {
      return res.status(404).json({
        status: false,
        message: "Role not found",
      });
    }

    res.json({
      status: true,
      data: role,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};


exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const role = await Role.findByPk(id);

    if (!role) {
      return res.status(404).json({
        status: false,
        message: "Role not found",
      });
    }

    // Validation
    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Name is required",
      });
    }

    // Unique check (ignore current id)
    const exists = await Role.findOne({
      where: {
        name,
        id: { [Op.ne]: id },
      },
    });

    if (exists) {
      return res.status(400).json({
        status: false,
        message: "Name already exists",
      });
    }

    await role.update({
      name
    });

    res.json({
      status: true,
      message: "Role updated successfully",
      data: role,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};


exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;

    const role = await Role.findByPk(id);

    if (!role) {
      return res.status(404).json({
        status: false,
        message: "Role not found",
      });
    }

    await role.destroy();
    res.json({
      status: true,
      message: "Role deleted successfully",
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};