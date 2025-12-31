import { Link, useLocation } from 'react-router-dom'
import SchoolIcon from '@mui/icons-material/School'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import '../../styles/components/navbar.css'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Login', path: '/login', icon: <LoginIcon fontSize="small" /> },
  { label: 'Register', path: '/register/student', icon: <PersonAddIcon fontSize="small" /> },
]

function Navbar() {
  const location = useLocation()

  return (
    <header className="navbar-shell">
      <div className="navbar-brand">
        <SchoolIcon className="navbar-brand-icon" />
        <Link to="/" className="navbar-title" aria-label="EduTrack landing page">
          EduTrack
        </Link>
      </div>
      <nav className="navbar-links" aria-label="Primary navigation">
        {navItems.map((item) => {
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
      </nav>
    </header>
  )
}

export default Navbar
