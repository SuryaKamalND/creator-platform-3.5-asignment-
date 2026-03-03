import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={styles.header}>
      <h2>DevForge</h2>
      <nav>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/register">Register</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    background: "#111827",
    color: "white"
  },
  link: {
    color: "white",
    marginLeft: "20px",
    textDecoration: "none"
  }
};