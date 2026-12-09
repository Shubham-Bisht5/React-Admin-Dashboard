const items = [
  ["▦", "Overview"], ["▤", "Orders"], ["♙", "Customers"],
  ["◇", "Products"], ["▥", "Analytics"]
];

export default function Sidebar({ active, setActive, open, close }) {
  return (
    <>
      {open && <button className="mobile-overlay" aria-label="Close menu" onClick={close} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand"><span className="brand-mark">o</span><span>orbit<span className="brand-light">.admin</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {items.map(([icon, label]) => (
            <button key={label} className={`nav-item ${active === label ? "active" : ""}`}
              onClick={() => { setActive(label); close(); }}>
              <span className="nav-icon">{icon}</span>{label}
              {label === "Orders" && <span className="nav-count">8</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="workspace-label">PREFERENCES</div>
          <button className="nav-item" onClick={() => setActive("Settings")}><span className="nav-icon">⚙</span>Settings</button>
          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Need a hand?</strong>
            <p>Visit our help center for tips and support.</p>
            <button onClick={() => alert("Help center demo")}>Open help center ↗</button>
          </div>
          <div className="profile">
            <div className="profile-avatar">JD</div>
            <div><strong>Jordan Davis</strong><small>Admin account</small></div>
            <span className="profile-more">•••</span>
          </div>
        </div>
      </aside>
    </>
  );
}
