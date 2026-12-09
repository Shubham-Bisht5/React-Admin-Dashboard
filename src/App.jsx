import { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import OrdersTable from "./components/OrdersTable";
import ProductsPanel from "./components/ProductsPanel";
import { initialOrders, monthlyRevenue } from "./data";

function DashboardContent({ orders, setSearch, search, status, setStatus }) {
  const filteredOrders = useMemo(() => orders.filter(o =>
    `${o.id} ${o.customer} ${o.email}`.toLowerCase().includes(search.toLowerCase()) &&
    (status === "All statuses" || o.status === status)
  ), [orders, search, status]);

  return <>  
    <div className="page-title-row">
      <div><div className="eyebrow">MONDAY, DECEMBER 7, 2026</div><h1>Good morning, Shubham Bisht<span>✦</span></h1><p>Here's what's happening with your store today.</p></div>
      <button className="primary-button" onClick={() => alert("Report export demo")}>⇩ <span>Download report</span></button>
    </div>
    <div className="stats-grid">
      <StatCard title="Total revenue" value="$84,254" change="12.8%" note="vs. last month" icon="$" tone="purple" />
      <StatCard title="Total orders" value="2,420" change="8.2%" note="vs. last month" icon="▤" tone="blue" />
      <StatCard title="Total customers" value="1,840" change="5.4%" note="vs. last month" icon="♙" tone="orange" />
      <StatCard title="Total profit" value="$24,560" change="10.1%" note="vs. last month" icon="↗" tone="green" />
    </div>
    <RevenueChart data={monthlyRevenue} />
    <div className="lower-grid">
      <div className="panel activity-panel">
        <div className="panel-heading"><div><h2>Order activity</h2><p>Latest transactions from your store</p></div><span className="live-label"><i /> Live</span></div>
        <div className="filter-row">
          <div className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders or customers..." /></div>
          <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter order status">
            <option>All statuses</option><option>Completed</option><option>Processing</option><option>Pending</option><option>Cancelled</option>
          </select>
        </div>
        <OrdersTable orders={filteredOrders} />
      </div>
      <ProductsPanel />
    </div>
  </>;
}

export default function App() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");

  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} open={menuOpen} close={() => setMenuOpen(false)} />
    <main className="main-content">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open navigation">☰</button>
        <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
        <div className="topbar-actions">
          <button className="icon-button" aria-label="Search" onClick={() => document.querySelector(".search-box input")?.focus()}>⌕</button>
          <button className="icon-button notification" aria-label="Notifications" onClick={() => alert("You're all caught up!")}>♧<i /></button>
          <div className="top-avatar">JD</div>
        </div>
      </header>
      {active === "Overview" ? <DashboardContent orders={initialOrders} search={search} setSearch={setSearch} status={status} setStatus={setStatus} /> :
        <section className="placeholder-page"><div className="placeholder-icon">✦</div><h1>{active}</h1><p>This section is ready for you to build next. The Overview page contains the working dashboard demo.</p><button className="primary-button" onClick={() => setActive("Overview")}>Back to overview</button></section>}
      <footer className="footer">© 2026 Orbit Admin. Built with React.js <span>Made for better business decisions.</span></footer>
    </main>
  </div>;
}
