import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

function Navbar() {
  return (
    <div
      style={{
        height: "70px",
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 25px",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "#f5f7fb",
          padding: "10px 14px",
          borderRadius: "8px",
          width: "280px",
        }}
      >
        <SearchIcon />

        <input
          type="text"
          placeholder="Search..."
          style={{
            border: "none",
            outline: "none",
            backgroundColor: "transparent",
            width: "100%",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >
        <NotificationsNoneIcon />
        <AccountCircleIcon style={{ fontSize: "38px" }} />
      </div>
    </div>
  );
}

export default Navbar;