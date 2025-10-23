import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

/**
 * A component that acts as a protected route. It checks if a user is authenticated
 * and, if not, redirects them to the login page.
 * * @param {object} props - The component's properties.
 * @param {React.ReactNode} props.children - The child components to render if the user is authenticated.
 */
function ProtectedRoute({ children }) {
 //   alert(children.at(0));
  const { user, loading } = useAuth();
   // alert("First ---->ProtectedRoute: user="+JSON.stringify(user));
  // While auth is initializing, render a minimal loader to avoid flashing protected UI
  if (loading) return <div style={{padding:20}}>Loading...</div>;
    //alert("ProtectedRoute: user="+JSON.stringify(user));
  const isAuthenticated = !!user;

  if (isAuthenticated) return children;
 // alert("ProtectedRoute: user...............= null");

  return <Navigate to="/login" replace />;
}

export default ProtectedRoute;
