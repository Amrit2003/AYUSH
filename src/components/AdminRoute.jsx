import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux'
function AdminRoute({ children }) {
  const { token } = useSelector((state) => state.auth);

  if (token !== null)
    return children
  else
    return <Navigate to="/login" />
}
export default AdminRoute;