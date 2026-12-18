import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyForm = {
  first_name: '', last_name: '', email: '', department: '',
  position: '', salary: '', hire_date: '',
};

export default function EmployeeForm({ employee, onSubmit, onClose, busy }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (employee) {
      setForm({
        first_name: employee.first_name || '',
        last_name: employee.last_name || '',
        email: employee.email || '',
        department: employee.department || '',
        position: employee.position || '',
        salary: employee.salary ?? '',
        hire_date: employee.hire_date ? employee.hire_date.slice(0, 10) : '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [employee]);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      salary: form.salary === '' ? null : Number(form.salary),
      hire_date: form.hire_date || null,
    });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">EMPLOYEE DETAILS</p>
            <h2 id="form-title">{employee ? 'Edit employee' : 'Add employee'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>First name<input name="first_name" value={form.first_name} onChange={update} required /></label>
            <label>Last name<input name="last_name" value={form.last_name} onChange={update} required /></label>
            <label className="full">Email address<input name="email" type="email" value={form.email} onChange={update} required /></label>
            <label>Department<input name="department" value={form.department} onChange={update} required /></label>
            <label>Position<input name="position" value={form.position} onChange={update} required /></label>
            <label>Salary (MAD)<input name="salary" type="number" min="0" step="0.01" value={form.salary} onChange={update} /></label>
            <label>Hire date<input name="hire_date" type="date" value={form.hire_date} onChange={update} /></label>
          </div>
          <div className="modal-actions">
            <button className="button secondary" type="button" onClick={onClose}>Cancel</button>
            <button className="button primary" type="submit" disabled={busy}>
              {busy ? 'Saving…' : employee ? 'Save changes' : 'Add employee'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
