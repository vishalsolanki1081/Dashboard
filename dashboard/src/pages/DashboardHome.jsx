import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PaymentsIcon from "@mui/icons-material/Payments";
import StatCard from "../components/StatCard";
import Charts from "../components/Charts";
import DataTable from "../components/DataTable";
function DashboardHome() {
  return (
    <div
      style={{
        padding: "30px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <h1>Dashboard</h1>
      <p>Welcome Vishal 👋</p>
      <div
  style={{
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "30px",
  }}
>
  <StatCard
  title="Total Users"
  value="1,250"
  icon={<PeopleAltIcon sx={{ fontSize: 35, color: "#2563eb" }} />}
  change="+12% this month"
/>

<StatCard
  title="Products"
  value="350"
  icon={<Inventory2Icon sx={{ fontSize: 35, color: "#10b981" }} />}
  change="+8% this month"
/>

<StatCard
  title="Orders"
  value="890"
  icon={<ShoppingCartIcon sx={{ fontSize: 35, color: "#f97316" }} />}
  change="+15% this month"
/>

<StatCard
  title="Revenue"
  value="₹1,25,000"
  icon={<PaymentsIcon sx={{ fontSize: 35, color: "#eab308" }} />}
  change="+18% this month"
/>
</div>

      <div
        style={{
          marginTop: "30px",
          background: "linear-gradient(90deg, #3b82f6, #2563eb)",
          borderRadius: "15px",
          padding: "30px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <Charts />
          <DataTable />
          <h2 style={{ margin: 0 }}>
            Explore Redesigned Able Pro 🚀
          </h2>

          <p style={{ marginTop: "10px" }}>
            The Brand New User Interface with power of React.
          </p>

          <button
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Explore
          </button>
        </div>

        <div style={{ fontSize: "70px" }}>🚀</div>
      </div>
    </div>
  );
}

export default DashboardHome;