import { Link } from 'react-router-dom'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt'
import Button from '../components/ui/Button'
import '../styles/landing.css'

function Landing() {
  return (
    <section className="landing-shell">
      <div className="landing-card">
        <h1 className="landing-title">EduTrack</h1>
        <p className="landing-subtitle">
          Simple authentication, guided onboarding, and dashboards built for students and teachers.
        </p>
        <div className="landing-actions">
          <Link to="/login" className="landing-action-link">
            <Button variant="primary">
              <LoginIcon fontSize="small" /> Login
            </Button>
          </Link>
          <Link to="/register" className="landing-action-link">
            <Button variant="ghost">
              <PersonAddAltIcon fontSize="small" /> Register
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Landing
