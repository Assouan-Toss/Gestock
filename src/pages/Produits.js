import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Package } from 'lucide-react';
import { productService } from '../services/api';
import ProductForm from '../components/products/ProductForm';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchTerm, products]);

  const loadProducts = async () => {
    try {
      const response = await productService.getAll();
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error);
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await productService.delete(id);
        await loadProducts();
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleFormSubmit = async () => {
    await loadProducts();
    handleFormClose();
  };

  const getStockStatus = (product) => {
    if (product.quantity === 0) return 'out-of-stock';
    if (product.quantity <= product.minStock) return 'low-stock';
    return 'in-stock';
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <div className="header-title">
          <Package size={24} />
          <h1>Gestion des Produits</h1>
        </div>
        <button className="btn btn-primary" onClick={handleCreate}>
          <Plus size={16} />
          Nouveau Produit
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Rechercher un produit par nom, SKU ou catégorie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="products-table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>SKU</th>
              <th>Catégorie</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Stock Min</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product.id}>
                <td className="product-name">{product.name}</td>
                <td>{product.sku}</td>
                <td>{product.category}</td>
                <td className="price">{product.price} €</td>
                <td className="quantity">{product.quantity}</td>
                <td>{product.minStock}</td>
                <td>
                  <span className={`stock-status ${getStockStatus(product)}`}>
                    {getStockStatus(product) === 'out-of-stock' && 'Rupture'}
                    {getStockStatus(product) === 'low-stock' && 'Faible'}
                    {getStockStatus(product) === 'in-stock' && 'OK'}
                  </span>
                </td>
                <td className="actions">
                  <button 
                    className="btn-icon edit"
                    onClick={() => handleEdit(product)}
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    className="btn-icon delete"
                    onClick={() => handleDelete(product.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="empty-state">
            <Package size={48} />
            <p>Aucun produit trouvé</p>
          </div>
        )}
      </div>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
};

export default Products;