import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/common/Loading';

const PrivateRoute = ({ children, role }) => {
  const { isAuthenticated, loading, user } = useAuth();

  // Show loading while checking auth state
  if (loading) return <Loading fullScreen />;

  // Not logged in
  if (!isAuthenticated) {
    if (role === 'admin') return <Navigate to="/admin/login" replace />;
    return <Navigate to="/login" replace />;
  }

  // Role-based access control
  switch (role) {
    case 'admin':
      if (user?.role !== 'ADMIN') return <Navigate to="/unauthorized" replace />;
      break;
    case 'customer':
      if (user?.role !== 'CUSTOMER') return <Navigate to="/unauthorized" replace />;
      break;
    default:
      // No role specified, allow access
      break;
  }

  // Authorized
  return children;
};

export default PrivateRoute;
