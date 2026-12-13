export default function OrdersTable({ orders, currency }) {
  return (
    <div className="card table-panel">
      <h3>🧾 Savdo Tarixi (Cheklar)</h3>
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Chek ID</th>
              <th>Mijoz</th>
              <th>Mahsulot & Soni</th>
              <th>Summa</th>
              <th>Vaqti</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td><code>{o.id}</code></td>
                <td>{o.customer}{o.phone && <small style={{ display: 'block' }}>{o.phone}</small>}{o.source === 'sayt' && <small className="brand-tag">sayt</small>}</td>
                <td>{o.items.map(i => <div key={i.productId}>{i.name} <b>x{i.qty}</b></div>)}</td>
                <td><b style={{ color: '#10b981' }}>{o.total.toLocaleString()} {currency}</b></td>
                <td><small>{o.date}</small></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
