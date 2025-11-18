// src/components/layout/Header.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const { getCartItemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileSearchOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="../../../public/images/products/Logo.png"
            alt="logo"
            className="h-10 w-10 object-contain"
          />
          <div>
            <h1 className="text-xl font-semibold text-gray-800 leading-tight">
              VISHWARAKSHA
            </h1>
            <p className="text-xs text-green-600 leading-none">
              Naturally Nourishing Your Health
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-700 hover:text-green-600 font-medium">
            Home
          </Link>
          <Link to="/products" className="text-gray-700 hover:text-green-600 font-medium">
            Products
          </Link>
          <Link to="/about" className="text-gray-700 hover:text-green-600 font-medium">
            About
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-green-600 font-medium">
            Contact
          </Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <form onSubmit={handleSearch} className="hidden lg:block relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          </form>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="relative group">
              <button className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium">
                <User className="w-5 h-5" />
                <span className="hidden md:block">{user?.name || 'Account'}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">My Orders</Link>
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="text-green-600 hover:text-green-700 font-medium hidden md:block">
              Login
            </Link>
          )}

          {/* Cart */}
          <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full">
            <ShoppingCart className="w-6 h-6 text-gray-700" />
            {getCartItemCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {getCartItemCount()}
              </span>
            )}
          </Link>

          {/* Mobile Menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden mt-4 pb-4 space-y-2">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600 font-medium">Home</Link>
          <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600 font-medium">Products</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600 font-medium">About</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600 font-medium">Contact</Link>
          {!isAuthenticated && (
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-green-600 font-medium">Login</Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
