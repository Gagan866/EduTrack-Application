import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import ProtectedRoute from './components/common/ProtectedRoute'
import Landing from './pages/Landing'
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import RegisterStudent from './features/student/RegisterStudent'
import RegisterTeacher from './features/teacher/RegisterTeacher'
import StudentDashboard from './features/student/StudentDashboard'
import TeacherDashboard from './features/teacher/TeacherDashboard'
import RoleManagement from './features/roles/RoleManagement'
import './styles/app.css'

function App() {
	return (
		<div className="app-shell">
			<Navbar />
			<main className="app-content">
				<Routes>
					<Route path="/" element={<Landing />} />
					<Route path="/login" element={<Login />} />
					<Route path="/register" element={<Register />} />
					<Route path="/register/student" element={<RegisterStudent />} />
					<Route path="/register/teacher" element={<RegisterTeacher />} />
					<Route
						path="/dashboard/student"
						element={
							<ProtectedRoute allowedRoles={["STUDENT"]}>
								<StudentDashboard />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/dashboard/teacher"
						element={
							<ProtectedRoute allowedRoles={["TEACHER"]}>
								<TeacherDashboard />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/role-management"
						element={
							<ProtectedRoute allowedRoles={["ADMIN", "TEACHER"]}>
								<RoleManagement />
							</ProtectedRoute>
						}
					/>
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</main>
		</div>
	)
}

export default App
