const Department = require('../models/Department');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const User = require('../models/User');

// Department Management
const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true });
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;
    const dept = new Department({ name, description });
    await dept.save();
    res.status(201).json(dept);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const dept = await Department.findByIdAndUpdate(id, req.body, { new: true });
    res.json(dept);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    await Department.findByIdAndUpdate(id, { isActive: false });
    res.json({ message: 'Department deactivated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Category Management
const getCategories = async (req, res) => {
  try {
    const { departmentId } = req.query;
    const query = { isActive: true };
    if (departmentId) query.department = departmentId;

    const categories = await Category.find(query).populate('department');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, department, description } = req.body;
    const category = new Category({ name, department, description });
    await category.save();
    await category.populate('department');
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndUpdate(id, req.body, { new: true }).populate('department');
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndUpdate(id, { isActive: false });
    res.json({ message: 'Category deactivated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// SubCategory Management
const getSubCategories = async (req, res) => {
  try {
    const { categoryId } = req.query;
    const query = { isActive: true };
    if (categoryId) query.category = categoryId;

    const subCategories = await SubCategory.find(query)
      .populate('category')
      .populate('assignedResolver', 'name email');
    res.json(subCategories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createSubCategory = async (req, res) => {
  try {
    const { name, category, assignedResolver, description } = req.body;
    const subCategory = new SubCategory({ name, category, assignedResolver, description });
    await subCategory.save();
    await subCategory.populate('category');
    await subCategory.populate('assignedResolver', 'name email');
    res.status(201).json(subCategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const subCategory = await SubCategory.findByIdAndUpdate(id, req.body, { new: true })
      .populate('category')
      .populate('assignedResolver', 'name email');
    res.json(subCategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await SubCategory.findByIdAndUpdate(id, { isActive: false });
    res.json({ message: 'SubCategory deactivated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// User Management
const getUsers = async (req, res) => {
  try {
    const { role, departmentId } = req.query;
    const query = { isActive: true };
    if (role) query.role = role;
    if (departmentId) query.department = departmentId;

    const users = await User.find(query).populate('department').select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, department, role } = req.body;
    const user = new User({ name, email, password, department, role });
    await user.save();
    await user.populate('department');
    res.status(201).json({
      ...user.toObject(),
      password: undefined
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    if (updateData.password) {
      const user = await User.findById(id);
      user.password = updateData.password;
      await user.save();
    } else {
      delete updateData.password;
    }
    const user = await User.findByIdAndUpdate(id, updateData, { new: true }).populate('department').select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndUpdate(id, { isActive: false });
    res.json({ message: 'User deactivated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getSubCategories,
  createSubCategory,
  updateSubCategory,
  deleteSubCategory,
  getUsers,
  createUser,
  updateUser,
  deleteUser
};
