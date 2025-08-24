const { Product, Category } = require("../../../models");
const { Op } = require("sequelize");

exports.createProduct = async (req, res) => {
  try {
    const { name, description, quantity, categoryIds } = req.body;
    const product = await Product.create({ name, description, quantity });
    if (categoryIds && categoryIds.length > 0) {
      console.log("Inside Cate");
      const categories = await Category.findAll({ where: { id: categoryIds } });
      await product.setCategories(categories);
    }
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, quantity, categoryIds } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    await product.update({ name, description, quantity });

    if (categoryIds && categoryIds.length > 0) {
      const categories = await Category.findAll({ where: { id: categoryIds } });
      await product.setCategories(categories);
    } else {
      await product.setCategories([]);
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.listProducts = async (req, res) => {
  try {
    const { page = 1, limit = 5, name, categories } = req.query;
    const whereCondition = {};
    if (name) {
      whereCondition.name = { [Op.like]: `%${name}%` };
    }
    const categoryFilter = categories
      ? categories.split(",").map((id) => parseInt(id))
      : [];
    const products = await Product.findAndCountAll({
      where: whereCondition,
      include: categoryFilter.length
        ? [{ model: Category, where: { id: categoryFilter } }]
        : [{ model: Category }],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
      order: [["createdAt", "DESC"]],
    });

    res.json({
      total: products.count,
      pages: Math.ceil(products.count / limit),
      currentPage: parseInt(page),
      data: products.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id, {
      include: [{ model: Category }],
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.destroy({ where: { id } });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
