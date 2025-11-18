import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, DollarSign, ShoppingCart, TrendingUp, Plus, Menu, X, Home, LogOut } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { orderService } from '../services/orderService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { products } = useProducts();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStock: 0,
  });

  useEffect(() => {
    fetchStats();
  }, [products]);

  const fetchStats = async () => {
    try {
      const orders = await orderService.getOrders();
      const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue: revenue,
        lowStock: products.filter(p => !p.inStock).length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-3 min-w-0">
      <div className={`p-3 rounded-full ${color} flex-shrink-0`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-gray-500 text-xs truncate">{title}</p>
        <p className="text-lg sm:text-2xl font-bold text-gray-800 truncate">{value}</p>
      </div>
    </div>
  );

  const ActionCard = ({ icon: Icon, title, description, onClick, color }) => (
    <button
      onClick={onClick}
      className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition text-left w-full"
    >
      <div className="flex items-start space-x-3">
        <Icon className={`w-7 h-7 ${color} flex-shrink-0`} />
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">{title}</h3>
          <p className="text-xs sm:text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </button>
  );

  const NavLink = ({ children, onClick, mobile = false }) => (
    <button
      onClick={() => {
        onClick();
        if (mobile) setMobileMenuOpen(false);
      }}
      className={`${
        mobile 
          ? 'block w-full text-left px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 transition' 
          : 'text-gray-700 hover:text-green-600 transition font-medium'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <span className="text-xl sm:text-2xl"><img src="../../../public/images/products/Logo.png" alt="add logo" height={"50px"} width={"50px"}  /></span>
              <div>
                <h1 className="text-base sm:text-xl font-bold text-green-600">VISHWARAKSHA</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Admin Panel</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <NavLink onClick={() => navigate('/admin')}>Dashboard</NavLink>
              <NavLink onClick={() => navigate('/admin/products')}>Products</NavLink>
              <NavLink onClick={() => navigate('/admin/orders')}>Orders</NavLink>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition text-sm"
              >
                <Home className="w-5 h-5" />
                <span>Back to Store</span>
              </button>
              <button
                onClick={() => navigate('/logout')}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition text-sm"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-green-600 transition"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="px-2 py-2 space-y-1">
              <NavLink mobile onClick={() => navigate('/admin')}>📊 Dashboard</NavLink>
              <NavLink mobile onClick={() => navigate('/admin/products')}>📦 Products</NavLink>
              <NavLink mobile onClick={() => navigate('/admin/orders')}>🛒 Orders</NavLink>
              <div className="border-t my-2"></div>
              <NavLink mobile onClick={() => navigate('/')}>🏠 Back to Store</NavLink>
              <NavLink mobile onClick={() => navigate('/logout')}>🚪 Logout</NavLink>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-xs sm:text-base text-gray-600 mt-1">Manage your Vishwaraksha store</p>
          </div>
          <button
            onClick={() => navigate('/admin/products/new')}
            className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition w-full sm:w-auto text-sm shadow-md"
          >
            <Plus className="w-5 h-5" />
            <span>Add Product</span>
          </button>
        </div>

        {/* Stats Cards - 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4 sm:mb-6">
          <StatCard icon={Package} title="Total Products" value={stats.totalProducts} color="bg-blue-500" />
          <StatCard icon={ShoppingCart} title="Total Orders" value={stats.totalOrders} color="bg-green-500" />
          <StatCard
            icon={DollarSign}
            title="Total Revenue"
            value={`₹${stats.totalRevenue.toFixed(2)}`}
            color="bg-purple-500"
          />
          <StatCard icon={TrendingUp} title="Low Stock" value={stats.lowStock} color="bg-red-500" />
        </div>

        {/* Quick Actions */}
        <div className="space-y-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:space-y-0">
          <ActionCard
            icon={Package}
            color="text-blue-500"
            title="Manage Products"
            description="Add, edit, or remove products"
            onClick={() => navigate('/admin/products')}
          />
          <ActionCard
            icon={ShoppingCart}
            color="text-green-500"
            title="View Orders"
            description="Manage customer orders"
            onClick={() => navigate('/admin/orders')}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;