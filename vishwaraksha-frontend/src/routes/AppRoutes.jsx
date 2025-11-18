import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';

// Pages
import HomePage from '../pages/HomePage';
import ProductsPage from '../pages/ProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import CheckoutPage from '../pages/CheckoutPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import CartPage from '../pages/CartPage';
import OrdersPage from '../pages/OrdersPage';
import OrderDetailPage from '../pages/OrderDetailPage';
import ProfilePage from '../pages/ProfilePage';
import OrderSuccessPage from '../pages/OrderSuccessPage';
import AdminDashboard from '../pages/AdminDashboard';
import AdminProducts from '../pages/AdminProducts';
import AdminProductForm from '../pages/AdminProductForm';
import AdminOrdersPage from '../pages/admin/AdminOrdersPage';
import AdminLoginPage from '../pages/admin/AdminLoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import TermsOfService from '../pages/TermsOfService';
import PrivacyPolicy from '../pages/PrivacyPolicy';

// Layouts
import MainLayout from '../components/layout/MainLayout';
import AdminLayout from '../components/layout/AdminLayout';

const AppRoutes = () => (
  <Routes>
    {/* Admin Login */}
    <Route path="/admin/login" element={<AdminLoginPage />} />

    {/* Public Routes */}
    <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
    <Route path="/products" element={<MainLayout><ProductsPage /></MainLayout>} />
    <Route path="/products/:id" element={<MainLayout><ProductDetailPage /></MainLayout>} />
    <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
    <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
    <Route path="/terms" element={<MainLayout><TermsOfService /></MainLayout>} />
    <Route path="/privacy" element={<MainLayout><PrivacyPolicy /></MainLayout>} />

    {/* Auth Routes */}
    <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
    <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

    {/* User Protected Routes */}
    <Route path="/checkout" element={<PrivateRoute><MainLayout><CheckoutPage /></MainLayout></PrivateRoute>} />
    <Route path="/cart" element={<PrivateRoute><MainLayout><CartPage /></MainLayout></PrivateRoute>} />
    <Route path="/orders" element={<PrivateRoute><MainLayout><OrdersPage /></MainLayout></PrivateRoute>} />
    <Route path="/orders/:id" element={<PrivateRoute><MainLayout><OrderDetailPage /></MainLayout></PrivateRoute>} />
    <Route path="/profile" element={<PrivateRoute><MainLayout><ProfilePage /></MainLayout></PrivateRoute>} />
    <Route path="/order-success" element={<PrivateRoute><MainLayout><OrderSuccessPage /></MainLayout></PrivateRoute>} />

    {/* Admin Protected Routes */}
    <Route path="/admin" element={<PrivateRoute role="admin"><AdminLayout><AdminDashboard /></AdminLayout></PrivateRoute>} />
    <Route path="/admin/products" element={<PrivateRoute role="admin"><AdminLayout><AdminProducts /></AdminLayout></PrivateRoute>} />
    <Route path="/admin/products/new" element={<PrivateRoute role="admin"><AdminLayout><AdminProductForm /></AdminLayout></PrivateRoute>} />
    <Route path="/admin/products/edit/:id" element={<PrivateRoute role="admin"><AdminLayout><AdminProductForm /></AdminLayout></PrivateRoute>} />
    <Route path="/admin/orders" element={<PrivateRoute role="admin"><AdminLayout><AdminOrdersPage /></AdminLayout></PrivateRoute>} />
    <Route path="/admin/orders/:id" element={<PrivateRoute role="admin"><AdminLayout><OrderDetailPage /></AdminLayout></PrivateRoute>} />

    {/* 404 */}
    <Route path="*" element={<MainLayout><NotFoundPage /></MainLayout>} />
  </Routes>
);

export default AppRoutes;
