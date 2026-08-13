import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "18%",
        minHeight: "100%",
        backgroundColor: "#1e293b",
        color: "white",
        borderRadius:"10px",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "35px" }}>Able</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "22px",
        }}
      >
        <Link  to={"/"} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <HomeIcon />
          <span>Dashboard</span>
        </Link>

        <Link  to={"/users"} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <PersonIcon />
          <span>Users</span>
        </Link>

        <Link  to={"/analytics"} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <BarChartIcon />
          <span>Analytics</span>
        </Link>

        <Link  to={"/settings"}  style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <SettingsIcon />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;