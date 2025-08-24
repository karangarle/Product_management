const { Category } = require("../../../models");

exports.getCategory = async (req, res) => {
  try {
    const users = await Category.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
