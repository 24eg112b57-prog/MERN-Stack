import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Complaint Registration System</h1>

      <br />

      <Link to="/register">
        <button>Register Complaint</button>
      </Link>

      <br /><br />

      <Link to="/login">
        <button>Admin Login</button>
      </Link>
    </div>
  );
}

export default Home;