import React, { useState, useEffect } from 'react';
import { Plus, Layers, Edit, Trash2 } from 'lucide-react';
import { categoryService } from '../services/api';
import './Categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await categoryService.getAll();
      setCategories(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des catégories:', error);
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormData({ name: '', description: '' });
    setEditingCategory(null);
    setShowForm(true);
  };

  const handleEdit = (category) => {
    setFormData({ name: category.name, description: category.description });
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      try {
        await categoryService.delete(id);
        await loadCategories();
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert('Impossible de supprimer cette catégorie car elle contient des produits.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Le nom de la catégorie est requis');
      return;
    }

    try {
      if (editingCategory) {
        await categoryService.update(editingCategory.id, formData);
      } else {
        await categoryService.create(formData);
      }
      
      await loadCategories();
      setShowForm(false);
      setFormData({ name: '', description: '' });
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="categories-page">
      <div className="page-header">
        <div className="header-title">
          <Layers size={24} />
          <h1>Gestion des Catégories</h1>
        </div>
        <button className="btn btn-primary" onClick={handleCreate}>
          <Plus size={16} />
          Nouvelle Catégorie
        </button>
      </div>

      <div className="categories-grid">
        {categories.map(category => (
          <div key={category.id} className="category-card">
            <div className="category-header">
              <h3>{category.name}</h3>
              <div className="category-actions">
                <button 
                  className="btn-icon edit"
                  onClick={() => handleEdit(category)}
                >
                  <Edit size={16} />
                </button>
                <button 
                  className="btn-icon delete"
                  onClick={() => handleDelete(category.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="category-description">
              {category.description || 'Aucune description'}
            </p>
          </div>
        ))}

        {categories.length === 0 && (
          <div className="empty-state">
            <Layers size={48} />
            <p>Aucune catégorie trouvée</p>
            <button className="btn btn-primary" onClick={handleCreate}>
              Créer la première catégorie
            </button>
          </div>
        )}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editingCategory ? 'Modifier la Catégorie' : 'Nouvelle Catégorie'}</h2>
              <button className="btn-icon" onClick={() => setShowForm(false)}>
                <Trash2 size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="category-form">
              <div className="form-group">
                <label>Nom de la catégorie *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                />
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  onClick={() => setShowForm(false)} 
                  className="btn btn-secondary"
                >
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCategory ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;