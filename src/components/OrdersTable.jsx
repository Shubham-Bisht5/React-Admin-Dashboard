export default function OrdersTable({ orders }) {
  return (
    <section className="panel orders-panel">
      <div className="panel-heading">
        <div><h2>Recent orders</h2><p>You have {orders.length} orders in this view</p></div>
        <button className="text-button">View all orders ↗</button>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
          <tbody>
            {orders.map(order => <tr key={order.id}>
              <td className="order-id">{order.id}</td>
              <td><div className="customer-cell"><span className="customer-avatar">{order.initials}</span><span><strong>{order.customer}</strong><small>{order.email}</small></span></div></td>
              <td>{order.date}</td><td className="amount">${order.amount.toLocaleString("en-US")}.00</td>
              <td><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></td>
            </tr>)}
            {orders.length === 0 && <tr><td colSpan="5" className="empty-state">No orders match your search.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
