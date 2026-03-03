import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Login</h2>
      <p>Login form will be implemented in the next lesson.</p>
      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}