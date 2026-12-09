import { useState } from "react";

export default function RevenueChart({ data }) {
  const [period, setPeriod] = useState("12 months");
  const visible = period === "6 months" ? data.slice(-6) : period === "3 months" ? data.slice(-3) : data;
  const max = Math.max(...visible.map(d => d.revenue)) * 1.15;
  const points = visible.map((d, i) => `${(i / Math.max(visible.length - 1, 1)) * 700},${190 - (d.revenue / max) * 165}`).join(" ");
  const area = `0,190 ${points} 700,190`;
  return (
    <section className="panel revenue-panel">
      <div className="panel-heading">
        <div><h2>Revenue overview</h2><p>Track your revenue performance over time</p></div>
        <select value={period} onChange={e => setPeriod(e.target.value)} aria-label="Revenue period">
          <option>12 months</option><option>6 months</option><option>3 months</option>
        </select>
      </div>
      <div className="chart-legend"><span className="legend-dot" /> Revenue <strong>$48,500</strong><span className="positive">+12.8%</span></div>
      <div className="chart-wrap">
        <div className="y-labels"><span>$50k</span><span>$40k</span><span>$30k</span><span>$20k</span><span>$10k</span><span>$0</span></div>
        <svg className="revenue-chart" viewBox="0 0 700 205" preserveAspectRatio="none" role="img" aria-label="Revenue line chart">
          {[20, 53, 86, 119, 152, 185].map(y => <line key={y} x1="0" y1={y} x2="700" y2={y} className="grid-line" />)}
          <polygon points={area} className="chart-area" />
          <polyline points={points} className="chart-line" />
          {visible.map((d, i) => <circle key={d.month} cx={(i / Math.max(visible.length - 1, 1)) * 700} cy={190 - (d.revenue / max) * 165} r="4" className="chart-point" />)}
        </svg>
      </div>
      <div className="x-labels">{visible.map(d => <span key={d.month}>{d.month}</span>)}</div>
    </section>
  );
}
