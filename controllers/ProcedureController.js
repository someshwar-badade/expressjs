const { Procedure } = require('../models');
const { Op } = require('sequelize');
const slugify = require('slugify');


exports.index = async (req, res) => {
  try {
    const { is_active, search } = req.query;
     
    const where = {};

    // Filter: is_active
    if (is_active !== undefined) {
      where.is_active = is_active === 'true' || is_active === true;
    }

    // Filter: search
    if (search) {
      where.name = {
        [Op.iLike]: `%${search}%`, // PostgreSQL LIKE
      };
    }

    const procedures = await Procedure.findAll({
      where,
      order: [['name', 'ASC']],
    });

    res.json({
      status: true,
      data: procedures,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};

exports.store = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Name is required",
      });
    }

    // Unique check
    const exists = await Procedure.findOne({ where: { name } });
    if (exists) {
      return res.status(400).json({
        status: false,
        message: "Name already exists",
      });
    }

    const procedure = await Procedure.create({
      name,
      slug: slugify(name, { lower: true }),
      description,
      is_active: true,
    });

    res.status(201).json({
      status: true,
      message: "Procedure created successfully",
      data: procedure,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};


exports.show = async (req, res) => {
  try {
    const { id } = req.params;

    const procedure = await Procedure.findByPk(id);

    if (!procedure) {
      return res.status(404).json({
        status: false,
        message: "Procedure not found",
      });
    }

    res.json({
      status: true,
      data: procedure,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};


exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, is_active } = req.body;

    const procedure = await Procedure.findByPk(id);

    if (!procedure) {
      return res.status(404).json({
        status: false,
        message: "Procedure not found",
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
    const exists = await Procedure.findOne({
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

    await procedure.update({
      name,
      slug: slugify(name, { lower: true }),
      description,
      is_active: is_active ?? procedure.is_active,
    });

    res.json({
      status: true,
      message: "Procedure updated successfully",
      data: procedure,
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};


exports.destroy = async (req, res) => {
  try {
    const { id } = req.params;

    const procedure = await Procedure.findByPk(id);

    if (!procedure) {
      return res.status(404).json({
        status: false,
        message: "Procedure not found",
      });
    }

    await procedure.destroy();

    res.json({
      status: true,
      message: "Procedure deleted successfully",
    });

  } catch (err) {
    res.status(500).json({ status: false, error: err.message });
  }
};