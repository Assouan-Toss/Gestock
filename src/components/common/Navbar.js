import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Package, BarChart3, Layers, Home } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/products', icon: Package, label: 'Produits' },
    { path: '/categories', icon: Layers, label: 'Catégories' },
    { path: '/reports', icon: BarChart3, label: 'Rapports' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Package className="navbar-logo" />
        <span>Gestock</span>
      </div>
      
      <ul className="navbar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <li key={item.path} className={`navbar-item ${isActive ? 'active' : ''}`}>
              <Link to={item.path} className="navbar-link">
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;