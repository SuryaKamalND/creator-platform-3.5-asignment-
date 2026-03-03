import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Build. Share. Innovate.</h1>
      <p>DevForge is a platform for developers to showcase projects and grow their presence.</p>

      <div style={{ marginTop: "20px" }}>
        <Link to="/register">
          <button style={{ marginRight: "10px" }}>Get Started</button>
        </Link>
        <Link to="/login">
          <button>Login</button>
        </Link>
      </div>
    </div>
  );
}