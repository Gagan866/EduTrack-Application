import PropTypes from 'prop-types'
import { Navigate, useLocation } from 'react-router-dom'
import '../../styles/components/protected-route.css'

function ProtectedRoute({ children, allowedRoles = [] }) {
  const location = useLocation()
  const token = typeof window !== 'undefined' ? localStorage.getItem('edutrack_token') : null
  const role = typeof window !== 'undefined' ? localStorage.getItem('edutrack_role') : null

  if (!token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  if (allowedRoles.length > 0 && role && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />
  }

  return <div className="protected-route-shell">{children}</div>
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  allowedRoles: PropTypes.arrayOf(PropTypes.string),
}

export default ProtectedRoute
