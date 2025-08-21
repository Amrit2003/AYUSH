import { Navigate } from 'react-router-dom';

function UserRoute({ children }) {
  const isUser = true; // Replace with your user authentication logic

  return isUser ? children : <Navigate to="/login" />;
}

export default UserRoute;