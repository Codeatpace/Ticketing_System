import React, { useState, useEffect } from 'react';
import { masterAPI } from '../../services/api';
import '../../styles/admin.css';

function SubCategoryMaster() {
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [resolvers, setResolvers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    assignedResolver: '',
    description: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
    fetchResolvers();
    fetchSubCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await masterAPI.getCategories({});
      setCategories(response.data);
    } catch (err) {
      setError('Failed to fetch categories');
    }
  };

  const fetchResolvers = async () => {
    try {
      const response = await masterAPI.getUsers({ role: 'Ticket Resolver' });
      setResolvers(response.data);
    } catch (err) {
      setError('Failed to fetch resolvers');
    }
  };

  const fetchSubCategories = async () => {
    try {
      const response = await masterAPI.getSubCategories({});
      setSubCategories(response.data);
    } catch (err) {
      setError('Failed to fetch sub-categories');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await masterAPI.updateSubCategory(editingId, formData);
      } else {
        await masterAPI.createSubCategory(formData);
      }
      setFormData({ name: '', category: '', assignedResolver: '', description: '' });
      setShowForm(false);
      setEditingId(null);
      fetchSubCategories();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (subCat) => {
    setFormData({
      name: subCat.name,
      category: subCat.category._id,
      assignedResolver: subCat.assignedResolver._id,
      description: subCat.description
    });
    setEditingId(subCat._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await masterAPI.deleteSubCategory(id);
      fetchSubCategories();
    } catch (err) {
      setError('Failed to delete sub-category');
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2>Sub-Category Master</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({ name: '', category: '', assignedResolver: '', description: '' });
          }}
          className="btn-primary"
        >
          {showForm ? '✕ Cancel' : '+ Add Sub-Category'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="form-section">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>
                    {cat.department?.name} - {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Sub-Category Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Assigned Resolver *</label>
              <select
                value={formData.assignedResolver}
                onChange={(e) => setFormData({ ...formData, assignedResolver: e.target.value })}
                required
              >
                <option value="">Select Resolver</option>
                {resolvers.map(resolver => (
                  <option key={resolver._id} value={resolver._id}>
                    {resolver.name} ({resolver.email})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="3"
              ></textarea>
            </div>
            <button type="submit" className="btn-primary">
              {editingId ? 'Update' : 'Create'}
            </button>
          </form>
        </div>
      )}

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Sub-Category Name</th>
              <th>Assigned Resolver</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subCategories.map(subCat => (
              <tr key={subCat._id}>
                <td>{subCat.category?.name}</td>
                <td>{subCat.name}</td>
                <td>{subCat.assignedResolver?.name}</td>
                <td className="actions">
                  <button onClick={() => handleEdit(subCat)} className="btn-edit">Edit</button>
                  <button onClick={() => handleDelete(subCat._id)} className="btn-delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SubCategoryMaster;
