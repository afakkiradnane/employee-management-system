import { useCallback, useEffect, useMemo, useState } from 'react';
import { Users, Search, Plus, RefreshCw, BriefcaseBusiness, Bell, ChevronDown } from 'lucide-react';
import { employeeService } from './services/employeeService';
import StatsCards from './components/StatsCards';
import EmployeeTable from './components/EmployeeTable';
import EmployeeForm from './components/EmployeeForm';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [modalEmployee, setModalEmployee] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [employeeData, statsData] = await Promise.all([
        employeeService.getAll(search),
        employeeService.getStats(),
      ]);
      setEmployees(employeeData);
      setStats(statsData);
    } catch (err) {
      setError(`${err.message}. Check that the backend and database are running.`);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { loadData(); }, [loadData]);

  const departmentCount = useMemo(() => stats?.total_departments || 0, [stats]);

  async function saveEmployee(payload) {
    setBusy(true);
    setError('');
    try {
      if (modalEmployee) await employeeService.update(modalEmployee.id, payload);
      else await employeeService.create(payload);
      setModalOpen(false);
      setModalEmployee(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteEmployee(employee) {
    const confirmed = window.confirm(`Delete ${employee.first_name} ${employee.last_name}?`);
    if (!confirmed) return;
    try {
      await employeeService.remove(employee.id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  function openCreate() {
    setModalEmployee(null);
    setModalOpen(true);
  }

  function openEdit(employee) {
    setModalEmployee(employee);
    setModalOpen(true);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Users size={21} /></span><span>people<span className="brand-light">desk</span></span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#employees"><Users size={18} /> Employees</a>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><BriefcaseBusiness size={18} /></div><strong>People first.</strong><p>Keep your team organized and moving forward.</p></div>
          <div className="profile"><div className="profile-avatar">AD</div><span><strong>Admin User</strong><small>Workspace admin</small></span><ChevronDown size={15} /></div>
        </div>
      </aside>

      <main className="main-content" id="employees">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Employees</strong></div>
          <button className="icon-button notification" aria-label="Notifications"><Bell size={19} /><i /></button>
        </header>

        <section className="page-heading">
          <div><p className="eyebrow">PEOPLE OPERATIONS</p><h1>Employees</h1><p className="subtitle">Manage your people, all in one place.</p></div>
          <button className="button primary" onClick={openCreate}><Plus size={17} /> Add employee</button>
        </section>

        <StatsCards stats={stats} />

        <section className="directory-card">
          <div className="directory-heading">
            <div><h2>All employees</h2><p>{stats?.total_employees ?? 0} people across {departmentCount} departments</p></div>
            <button className="button secondary refresh" onClick={loadData} disabled={loading}><RefreshCw size={15} /> Refresh</button>
          </div>
          <div className="toolbar">
            <div className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search employees..." /></div>
            <span className="result-count">{employees.length} results</span>
          </div>
          {error && <div className="error-banner" role="alert">{error}</div>}
          {loading ? <div className="loading-state">Loading employees…</div> : <EmployeeTable employees={employees} onEdit={openEdit} onDelete={deleteEmployee} />}
        </section>
        <footer>© 2025 PeopleDesk <span>Employee Management System</span></footer>
      </main>

      {modalOpen && <EmployeeForm employee={modalEmployee} onSubmit={saveEmployee} onClose={() => setModalOpen(false)} busy={busy} />}
    </div>
  );
}
