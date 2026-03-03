import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Create Account</h2>
      <p>Registration form coming soon.</p>
      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}