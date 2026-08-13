function StatCard({ title, value, icon, change }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "14px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        minWidth: "220px",
        flex: 1,
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            color: "#6b7280",
            fontSize: "15px",
          }}
        >
          {title}
        </p>

        <h2
          style={{
            margin: "8px 0",
            color: "#111827",
          }}
        >
          {value}
        </h2>

        <p
          style={{
            margin: 0,
            color: "#16a34a",
            fontSize: "14px",
          }}
        >
          {change}
        </p>
      </div>

      <div
        style={{
          width: "55px",
          height: "55px",
          borderRadius: "12px",
          background: "#e0e7ff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
        }}
      >
        {icon}
      </div>
    </div>
  );
}

export default StatCard;