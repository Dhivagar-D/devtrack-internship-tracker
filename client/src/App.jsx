import { useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, Plus, Search, Trash2, Pencil, X, LayoutDashboard, ExternalLink, RefreshCw } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offered', 'Rejected'];
const emptyForm = { company: '', role: '', status: 'Applied', appliedDate: new Date().toISOString().slice(0, 10), location: '', jobUrl: '', notes: '' };

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || 'Request failed. Check the API server.'
    );
  }

  return result;
}

export default function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadApplications() {
    setLoading(true); setError('');
    try {
      const result = await request('/applications');
      setItems(result.data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadApplications(); }, []);

  const visibleItems = useMemo(() => items.filter(item => {
    const matchesStatus = filter === 'All' || item.status === filter;
    const term = search.toLowerCase();
    return matchesStatus && `${item.company} ${item.role}`.toLowerCase().includes(term);
  }), [items, filter, search]);

  const counts = useMemo(() => ({
    total: items.length,
    interviews: items.filter(x => x.status === 'Interview').length,
    offers: items.filter(x => x.status === 'Offered').length,
    pending: items.filter(x => ['Applied', 'Assessment'].includes(x.status)).length
  }), [items]);

  function openCreate() { setForm(emptyForm); setEditingId(null); setShowForm(true); }
  function openEdit(item) {
    setForm({ ...item, appliedDate: item.appliedDate?.slice(0, 10) || emptyForm.appliedDate });
    setEditingId(item._id); setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault(); setError('');
    try {
      if (editingId) await request(`/applications/${editingId}`, { method: 'PUT', body: JSON.stringify(form) });
      else await request('/applications', { method: 'POST', body: JSON.stringify(form) });
      setShowForm(false); setForm(emptyForm); setEditingId(null); await loadApplications();
    } catch (err) { setError(err.message); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    try { await request(`/applications/${id}`, { method: 'DELETE' }); await loadApplications(); }
    catch (err) { setError(err.message); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><BriefcaseBusiness size={21}/></span><span>devtrack<span className="brand-dot">.</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav-item active"><LayoutDashboard size={18}/> Dashboard</div>
      <div className="sidebar-bottom"><div className="avatar">D</div><div><strong>My workspace</strong><small>Internship search</small></div></div>
    </aside>

    <main className="main">
      <header className="topbar"><div><span className="eyebrow">WORKSPACE / OVERVIEW</span><h1>Application dashboard</h1><p className="subheading">Keep your career journey organized.</p></div><button className="primary-btn" onClick={openCreate}><Plus size={17}/> Add application</button></header>

      {error && <div className="alert"><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss"><X size={16}/></button></div>}

      <section className="stats-grid">
        <Stat label="Total applications" value={counts.total} hint="All tracked opportunities" tone="violet"/>
        <Stat label="Interviews" value={counts.interviews} hint="Interview stage" tone="blue"/>
        <Stat label="Offers received" value={counts.offers} hint="Positive outcomes" tone="green"/>
        <Stat label="In progress" value={counts.pending} hint="Applied or assessment" tone="orange"/>
      </section>

      <section className="panel">
        <div className="panel-head"><div><h2>Your applications</h2><p>Manage and monitor every opportunity.</p></div><button className="icon-btn" onClick={loadApplications} title="Refresh"><RefreshCw size={17}/></button></div>
        <div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..."/></div><select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></div>
        {loading ? <div className="empty-state">Loading applications...</div> : visibleItems.length === 0 ? <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={24}/></div><strong>No applications found</strong><span>Add your first opportunity or change your search.</span><button className="text-btn" onClick={openCreate}>+ Add application</button></div> :
          <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th>LOCATION</th><th>ACTIONS</th></tr></thead><tbody>
            {visibleItems.map(item => <tr key={item._id}><td><div className="company-cell"><div className="company-logo">{item.company.slice(0,1).toUpperCase()}</div><div><strong>{item.company}</strong><span>{item.role}</span></div></div></td><td>{new Date(item.appliedDate).toLocaleDateString()}</td><td><span className={`status status-${item.status.toLowerCase()}`}>{item.status}</span></td><td>{item.location || '—'}</td><td><div className="actions">{item.jobUrl && <a className="icon-btn" href={item.jobUrl} target="_blank" rel="noreferrer" title="Open job link"><ExternalLink size={16}/></a>}<button className="icon-btn" onClick={() => openEdit(item)} title="Edit"><Pencil size={16}/></button><button className="icon-btn danger" onClick={() => handleDelete(item._id)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}
          </tbody></table></div>}
        <div className="panel-foot">Showing {visibleItems.length} of {items.length} applications</div>
      </section>
      <footer>DEVTRACK <span>·</span> Built with the MERN stack</footer>
    </main>

    {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}><section className="modal"><div className="modal-head"><div><h2>{editingId ? 'Edit application' : 'Add application'}</h2><p>Enter the opportunity details below.</p></div><button className="icon-btn" onClick={() => setShowForm(false)}><X size={19}/></button></div>
      <form onSubmit={handleSubmit}><div className="form-grid">
        <label>Company name *<input required maxLength="100" value={form.company} onChange={e => setForm({...form, company:e.target.value})} placeholder="e.g. Frigga Cloud Labs"/></label>
        <label>Job role *<input required maxLength="120" value={form.role} onChange={e => setForm({...form, role:e.target.value})} placeholder="e.g. Software Developer Intern"/></label>
        <label>Status<select value={form.status} onChange={e => setForm({...form, status:e.target.value})}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Application date *<input required type="date" value={form.appliedDate} onChange={e => setForm({...form, appliedDate:e.target.value})}/></label>
        <label>Location<input maxLength="100" value={form.location} onChange={e => setForm({...form, location:e.target.value})} placeholder="e.g. Remote / Chennai"/></label>
        <label>Job URL<input type="url" value={form.jobUrl} onChange={e => setForm({...form, jobUrl:e.target.value})} placeholder="https://..."/></label>
        <label className="full">Notes<textarea rows="3" maxLength="1000" value={form.notes} onChange={e => setForm({...form, notes:e.target.value})} placeholder="Interview date, contact, reminders..."/></label>
      </div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-btn" type="submit">{editingId ? 'Save changes' : 'Create application'}</button></div></form>
    </section></div>}
  </div>;
}

function Stat({ label, value, hint, tone }) {
  return <article className="stat-card"><div className={`stat-symbol ${tone}`}><BriefcaseBusiness size={18}/></div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-hint">{hint}</span></article>;
}
