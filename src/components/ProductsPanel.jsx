import { products } from "../data";

export default function ProductsPanel() {
  return <section className="panel products-panel">
    <div className="panel-heading"><div><h2>Top products</h2><p>Your best performing products this month</p></div><button className="text-button">See all ↗</button></div>
    {products.map((p, i) => <div className="product-row" key={p.name}>
      <div className={`product-thumb thumb-${i}`}>{["◉","▣","⌚","◐"][i]}</div>
      <div className="product-info"><strong>{p.name}</strong><small>{p.category} · {p.sales.toLocaleString()} sales</small></div>
      <div className="product-stock"><strong>{p.stock}</strong><small>in stock</small></div>
    </div>)}
  </section>;
}
