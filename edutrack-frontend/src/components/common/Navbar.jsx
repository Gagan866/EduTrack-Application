import { Link, useLocation, useNavigate } from 'react-router-dom'
import SchoolIcon from '@mui/icons-material/School'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import '../../styles/components/navbar.css'

const navItems = [
  { label: 'Login', path: '/login', icon: <LoginIcon fontSize="small" /> },
  { label: 'Register', path: '/register', icon: <PersonAddIcon fontSize="small" /> },
]

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const isAuthed = typeof window !== 'undefined' && !!localStorage.getItem('edutrack_token')
  const userRole = typeof window !== 'undefined' ? localStorage.getItem('edutrack_role') : null
  const facultyRole = typeof window !== 'undefined' ? localStorage.getItem('edutrack_faculty_role') : null

  // Show role management for ADMIN, PRINCIPAL, or HOD
  const canManageRoles = userRole === 'ADMIN' || facultyRole === 'PRINCIPAL' || facultyRole === 'HOD'

  const handleLogout = () => {
    localStorage.removeItem('edutrack_token')
    localStorage.removeItem('edutrack_role')
    localStorage.removeItem('edutrack_email')
    localStorage.removeItem('edutrack_faculty_role')
    localStorage.removeItem('edutrack_coordinator_role')
    localStorage.removeItem('edutrack_coordinator_roles')
    navigate('/login', { replace: true })
  }

  return (
    <header className="navbar-shell">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <SchoolIcon className="navbar-brand-icon" />
          <span>EduTrack</span>
        </Link>
        <nav className="navbar-links" aria-label="Primary navigation">
          {!isAuthed && navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              >
                {item.icon && <span className="navbar-link-icon">{item.icon}</span>}
                <span>{item.label}</span>
              </Link>
            )
          })}
          {isAuthed && canManageRoles && (
            <Link
              to="/role-management"
              className={`navbar-link ${location.pathname === '/role-management' ? 'navbar-link-active' : ''}`}
            >
              <span className="navbar-link-icon"><AdminPanelSettingsIcon fontSize="small" /></span>
              <span>Manage Roles</span>
            </Link>
          )}
          {isAuthed && (
            <button type="button" className="navbar-link navbar-link-logout" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
