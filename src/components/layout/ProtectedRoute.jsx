import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles = ['student', 'client', 'admin'] }) {
  const { session, isAuthenticated, setAuthNotice } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setAuthNotice('401 Unauthorized — Please sign in to access the Client Portal.');
    }
  }, [isAuthenticated, setAuthNotice]);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!allowedRoles.includes(session.role)) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
          <h1 className="text-lg font-bold text-amber-900">403 Forbidden</h1>
          <p className="text-sm text-amber-800 mt-1">
            Your role ({session.role}) does not have permission to view this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
}
