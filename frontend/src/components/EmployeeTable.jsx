import { Pencil, Trash2, Mail } from 'lucide-react';

function initials(employee) {
  return `${employee.first_name?.[0] || ''}${employee.last_name?.[0] || ''}`.toUpperCase();
}

export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if (!employees.length) {
    return <div className="empty-state"><div className="empty-icon">⌕</div><h3>No employees found</h3><p>Try another search or add a new employee.</p></div>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead><tr>
          <th>Employee</th><th>Department</th><th>Position</th><th>Salary</th><th>Hire date</th><th>Actions</th>
        </tr></thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <div className="person-cell">
                  <span className="avatar">{initials(employee)}</span>
                  <span><strong>{employee.first_name} {employee.last_name}</strong><small><Mail size={12} /> {employee.email}</small></span>
                </div>
              </td>
              <td><span className="department-pill">{employee.department}</span></td>
              <td>{employee.position}</td>
              <td>{employee.salary == null ? '—' : `${Number(employee.salary).toLocaleString('fr-FR')} MAD`}</td>
              <td>{employee.hire_date ? new Date(`${employee.hire_date.slice(0, 10)}T00:00:00`).toLocaleDateString('fr-FR') : '—'}</td>
              <td><div className="actions">
                <button className="icon-button" onClick={() => onEdit(employee)} aria-label="Edit employee"><Pencil size={16} /></button>
                <button className="icon-button danger" onClick={() => onDelete(employee)} aria-label="Delete employee"><Trash2 size={16} /></button>
              </div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
