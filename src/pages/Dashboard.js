import React, { useState, useEffect } from 'react';
import { Package, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';
import { productService, transactionService } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    totalValue: 0,
    recentTransactions: 0
  });
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [productsRes, transactionsRes] = await Promise.all([
        productService.getAll(),
        transactionService.getAll()
      ]);

      const products = productsRes.data;
      const transactions = transactionsRes.data;

      const totalValue = products.reduce((sum, product) => 
        sum + (product.price * product.quantity), 0
      );
      
      const lowStock = products.filter(product => 
        product.quantity <= product.minStock
      );

      setStats({
        totalProducts: products.length,
        lowStock: lowStock.length,
        totalValue: totalValue,
        recentTransactions: transactions.length
      });

      setLowStockProducts(lowStock.slice(0, 5));
    } catch (error) {
      console.error('Erreur lors du chargement du dashboard:', error);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={24} />
      </div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );

  return (
    <div className="dashboard">
      <h1>Tableau de Bord</h1>
      
      <div className="stats-grid">
        <StatCard 
          icon={Package} 
          title="Total Produits" 
          value={stats.totalProducts}
          color="blue"
        />
        <StatCard 
          icon={AlertTriangle} 
          title="Stock Faible" 
          value={stats.lowStock}
          color="red"
        />
        <StatCard 
          icon={DollarSign} 
          title="Valeur Totale" 
          value={`${stats.totalValue.toFixed(2)} €`}
          color="green"
        />
        <StatCard 
          icon={TrendingUp} 
          title="Transactions" 
          value={stats.recentTransactions}
          color="purple"
        />
      </div>

      {lowStockProducts.length > 0 && (
        <div className="alert-section">
          <h2>Produits en Stock Faible</h2>
          <div className="alert-list">
            {lowStockProducts.map(product => (
              <div key={product.id} className="alert-item">
                <AlertTriangle size={16} className="alert-icon" />
                <span>{product.name}</span>
                <span className="stock-quantity">
                  Stock: {product.quantity} (Min: {product.minStock})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;