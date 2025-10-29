import React, { useState, useEffect } from 'react';
import { BarChart3, Download, TrendingUp, TrendingDown } from 'lucide-react';
import { productService, transactionService } from '../services/api';
import './Reports.css';

const Reports = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalValue: 0,
    lowStockCount: 0,
    outOfStockCount: 0
  });
  const [categoryStats, setCategoryStats] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReportsData();
  }, []);

  const loadReportsData = async () => {
    try {
      const [productsRes, transactionsRes] = await Promise.all([
        productService.getAll(),
        transactionService.getAll()
      ]);

      const products = productsRes.data;
      const transactions = transactionsRes.data;

      // Calcul des statistiques générales
      const totalValue = products.reduce((sum, product) => 
        sum + (product.price * product.quantity), 0
      );
      
      const lowStock = products.filter(product => 
        product.quantity > 0 && product.quantity <= product.minStock
      );
      
      const outOfStock = products.filter(product => product.quantity === 0);

      // Statistiques par catégorie
      const categories = {};
      products.forEach(product => {
        if (!categories[product.category]) {
          categories[product.category] = {
            name: product.category,
            productCount: 0,
            totalValue: 0,
            totalQuantity: 0
          };
        }
        categories[product.category].productCount++;
        categories[product.category].totalValue += product.price * product.quantity;
        categories[product.category].totalQuantity += product.quantity;
      });

      setStats({
        totalProducts: products.length,
        totalValue: totalValue,
        lowStockCount: lowStock.length,
        outOfStockCount: outOfStock.length
      });

      setCategoryStats(Object.values(categories));
      setRecentTransactions(transactions.slice(-10).reverse());
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des rapports:', error);
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    // Simulation d'export CSV
    alert('Fonctionnalité d\'export à implémenter');
  };

  if (loading) {
    return <div className="loading">Chargement des rapports...</div>;
  }

  return (
    <div className="reports-page">
      <div className="page-header">
        <div className="header-title">
          <BarChart3 size={24} />
          <h1>Rapports et Statistiques</h1>
        </div>
        <button className="btn btn-primary" onClick={exportToCSV}>
          <Download size={16} />
          Exporter CSV
        </button>
      </div>

      <div className="reports-grid">
        <div className="report-section">
          <h2>Aperçu du Stock</h2>
          <div className="stats-cards">
            <div className="stat-card large">
              <div className="stat-value">{stats.totalProducts}</div>
              <div className="stat-label">Produits Total</div>
            </div>
            <div className="stat-card large">
              <div className="stat-value">{stats.totalValue.toFixed(2)} €</div>
              <div className="stat-label">Valeur Totale</div>
            </div>
            <div className="stat-card large warning">
              <div className="stat-value">{stats.lowStockCount}</div>
              <div className="stat-label">Stock Faible</div>
            </div>
            <div className="stat-card large danger">
              <div className="stat-value">{stats.outOfStockCount}</div>
              <div className="stat-label">Rupture de Stock</div>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h2>Stock par Catégorie</h2>
          <div className="category-stats">
            {categoryStats.map((category, index) => (
              <div key={index} className="category-stat-item">
                <div className="category-name">{category.name}</div>
                <div className="category-details">
                  <span>{category.productCount} produits</span>
                  <span>{category.totalQuantity} unités</span>
                  <span className="value">{category.totalValue.toFixed(2)} €</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="report-section">
          <h2>Transactions Récentes</h2>
          <div className="transactions-list">
            {recentTransactions.map(transaction => (
              <div key={transaction.id} className="transaction-item">
                <div className={`transaction-type ${transaction.type}`}>
                  {transaction.type === 'entree' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {transaction.type === 'entree' ? 'Entrée' : 'Sortie'}
                </div>
                <div className="transaction-details">
                  <div className="transaction-info">
                    <span className="quantity">{transaction.quantity} unités</span>
                    <span className="reason">{transaction.reason}</span>
                  </div>
                  <div className="transaction-date">{transaction.date}</div>
                </div>
              </div>
            ))}
            
            {recentTransactions.length === 0 && (
              <div className="empty-transactions">
                Aucune transaction récente
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;