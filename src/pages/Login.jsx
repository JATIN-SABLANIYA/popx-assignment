
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <h1 className="title">
        Signin to your <br />
        PopX account
      </h1>

      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit.
      </p>

      <input
        className="input-field"
        type="email"
        placeholder="Enter email address"
      />

      <input
        className="input-field"
        type="password"
        placeholder="Enter password"
      />

      <button
        className="btn login-btn"
        onClick={() => navigate("/profile")}
      >
        Login
      </button>
    </div>
  );
}

export default Login;