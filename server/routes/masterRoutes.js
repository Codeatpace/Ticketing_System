const express = require('express');
const masterController = require('../controllers/masterController');
const { authMiddleware, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

// Department Routes
router.get('/departments', masterController.getDepartments);
router.post('/departments', authorize('System Administrator'), masterController.createDepartment);
router.put('/departments/:id', authorize('System Administrator'), masterController.updateDepartment);
router.delete('/departments/:id', authorize('System Administrator'), masterController.deleteDepartment);

// Category Routes
router.get('/categories', masterController.getCategories);
router.post('/categories', authorize('System Administrator'), masterController.createCategory);
router.put('/categories/:id', authorize('System Administrator'), masterController.updateCategory);
router.delete('/categories/:id', authorize('System Administrator'), masterController.deleteCategory);

// SubCategory Routes
router.get('/subcategories', masterController.getSubCategories);
router.post('/subcategories', authorize('System Administrator'), masterController.createSubCategory);
router.put('/subcategories/:id', authorize('System Administrator'), masterController.updateSubCategory);
router.delete('/subcategories/:id', authorize('System Administrator'), masterController.deleteSubCategory);

// User Routes
router.get('/users', authorize('System Administrator', 'Department Manager'), masterController.getUsers);
router.post('/users', authorize('System Administrator'), masterController.createUser);
router.put('/users/:id', authorize('System Administrator'), masterController.updateUser);
router.delete('/users/:id', authorize('System Administrator'), masterController.deleteUser);

module.exports = router;
