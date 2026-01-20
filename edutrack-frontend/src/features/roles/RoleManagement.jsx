import { useEffect, useState } from 'react'
import { getAllTeachers, assignRole, getAvailableFacultyRoles, getAvailableCoordinatorRoles } from '../../services/roles/roles.api'
import '../../styles/roles/role-management.css'

const RoleManagement = () => {
  const [teachers, setTeachers] = useState([])
  const [availableFacultyRoles, setAvailableFacultyRoles] = useState([])
  const [availableCoordinatorRoles, setAvailableCoordinatorRoles] = useState([])
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [facultyRole, setFacultyRole] = useState('')
  const [coordinatorRoles, setCoordinatorRoles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const userRole = localStorage.getItem('edutrack_role')
  const userFacultyRole = localStorage.getItem('edutrack_faculty_role')
  const userEmail = localStorage.getItem('edutrack_email')

  useEffect(() => {
    fetchTeachers()
    fetchAvailableRoles()
  }, [])

  const fetchTeachers = async () => {
    try {
      const data = await getAllTeachers()
      setTeachers(data)
    } catch (err) {
      setError('Failed to load teachers')
    }
  }

  const fetchAvailableRoles = async () => {
    try {
      const [faculty, coordinator] = await Promise.all([
        getAvailableFacultyRoles(),
        getAvailableCoordinatorRoles()
      ])
      setAvailableFacultyRoles(faculty)
      setAvailableCoordinatorRoles(coordinator)
    } catch (err) {
      setError('Failed to load available roles')
    }
  }

  const handleAssignRole = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!selectedTeacher) {
      setError('Please select a teacher')
      return
    }

    setLoading(true)
    try {
      await assignRole({
        teacherId: selectedTeacher,
        facultyRole: facultyRole || null,
        coordinatorRoles
      })
      setSuccess('Role assigned successfully')
      setSelectedTeacher(null)
      setFacultyRole('')
      setCoordinatorRoles([])
      fetchTeachers() // Refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign role')
    } finally {
      setLoading(false)
    }
  }

  const getRoleLabel = () => {
    if (userRole === 'ADMIN') return 'Admin'
    if (userFacultyRole === 'PRINCIPAL') return 'Principal'
    if (userFacultyRole === 'HOD') return 'HOD'
    return 'User'
  }

  return (
    <div className="role-management-container">
      <div className="role-management-header">
        <h1>Role Management</h1>
        <p className="role-badge">Logged in as: {getRoleLabel()}</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="role-management-content">
        <div className="assign-role-section">
          <h2>Assign Role</h2>
          <form onSubmit={handleAssignRole} className="assign-role-form">
            <div className="form-group">
              <label>Select Teacher</label>
              <select 
                value={selectedTeacher || ''} 
                onChange={(e) => setSelectedTeacher(e.target.value)}
                required
              >
                <option value="">Choose a teacher...</option>
                {teachers
                  .filter(teacher => {
                    // Always exclude self
                    if (teacher.email === userEmail) return false
                    
                    // If current user is HOD, also exclude PRINCIPAL
                    if (userFacultyRole === 'HOD' && teacher.facultyRole === 'PRINCIPAL') return false
                    
                    return true
                  })
                  .map(teacher => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.fullName} ({teacher.employeeId}) - {teacher.department}
                  </option>
                ))}
              </select>
            </div>

            {availableFacultyRoles.length > 0 && (
              <div className="form-group">
                <label>Faculty Role</label>
                <select value={facultyRole} onChange={(e) => setFacultyRole(e.target.value)}>
                  <option value="">None</option>
                  {availableFacultyRoles.map(role => (
                    <option key={role} value={role}>{role.replace('_', ' ')}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label>Coordinator Roles (Select all that apply)</label>
              <div className="checkbox-group">
                {availableCoordinatorRoles.map(role => (
                  <label key={role} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={coordinatorRoles.includes(role)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setCoordinatorRoles([...coordinatorRoles, role])
                        } else {
                          setCoordinatorRoles(coordinatorRoles.filter(r => r !== role))
                        }
                      }}
                    />
                    <span>{role.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Assigning...' : 'Assign Role'}
            </button>
          </form>
        </div>

        <div className="teachers-list-section">
          <h2>All Teachers</h2>
          <div className="teachers-table-wrapper">
            <table className="teachers-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Employee ID</th>
                  <th>Department</th>
                  <th>Faculty Role</th>
                  <th>Coordinator Role</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map(teacher => (
                  <tr key={teacher.id}>
                    <td>{teacher.fullName}</td>
                    <td>{teacher.employeeId}</td>
                    <td>{teacher.department}</td>
                    <td>
                      <span className={`role-tag ${teacher.facultyRole ? 'role-active' : ''}`}>
                        {teacher.facultyRole ? teacher.facultyRole.replace('_', ' ') : 'None'}
                      </span>
                    </td>
                    <td>
                      {teacher.coordinatorRoles && teacher.coordinatorRoles.length > 0 ? (
                        teacher.coordinatorRoles.map((role) => (
                          <span key={role} className="role-tag role-active" style={{ marginRight: '0.35rem' }}>
                            {role.replace('_', ' ')}
                          </span>
                        ))
                      ) : (
                        <span className="role-tag">None</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleManagement
