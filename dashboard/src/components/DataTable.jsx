const orders = [
  {
    id: "#ORD-101",
    customer: "Rahul Sharma",
    product: "Laptop",
    amount: "₹55,000",
    status: "Completed",
  },
  {
    id: "#ORD-102",
    customer: "Aman Verma",
    product: "Headphones",
    amount: "₹3,500",
    status: "Pending",
  },
  {
    id: "#ORD-103",
    customer: "Priya Singh",
    product: "Smartphone",
    amount: "₹28,000",
    status: "Completed",
  },
  {
    id: "#ORD-104",
    customer: "Neha Jain",
    product: "Keyboard",
    amount: "₹2,200",
    status: "Cancelled",
  },
];

function DataTable() {
  return (
    <div
      style={{
        marginTop: "30px",
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        overflowX: "auto",
      }}
    >
      <h2 style={{ color: "#111827" }}>Recent Orders</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          color: "#111827",
        }}
      >
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th style={headingStyle}>Order ID</th>
            <th style={headingStyle}>Customer</th>
            <th style={headingStyle}>Product</th>
            <th style={headingStyle}>Amount</th>
            <th style={headingStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td style={cellStyle}>{order.id}</td>
              <td style={cellStyle}>{order.customer}</td>
              <td style={cellStyle}>{order.product}</td>
              <td style={cellStyle}>{order.amount}</td>

              <td style={cellStyle}>
                <span
                  style={{
                    padding: "6px 10px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: "600",
                    color:
                      order.status === "Completed"
                        ? "#15803d"
                        : order.status === "Pending"
                        ? "#a16207"
                        : "#b91c1c",
                    background:
                      order.status === "Completed"
                        ? "#dcfce7"
                        : order.status === "Pending"
                        ? "#fef9c3"
                        : "#fee2e2",
                  }}
                >
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const headingStyle = {
  padding: "14px",
  textAlign: "left",
  borderBottom: "1px solid #e5e7eb",
};

const cellStyle = {
  padding: "14px",
  borderBottom: "1px solid #e5e7eb",
};

export default DataTable;