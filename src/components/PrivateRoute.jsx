import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const isAuthenticated = false; // Replace with your authentication logic

  return isAuthenticated ? children : <Navigate to="/login" />;
}

export default PrivateRoute;