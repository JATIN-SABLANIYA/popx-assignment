import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <h1 className="title">
        Create your <br />
        PopX account
      </h1>

      <input className="input-field" placeholder="Full Name" />
      <input className="input-field" placeholder="Phone Number" />
      <input className="input-field" placeholder="Email Address" />
      <input
        className="input-field"
        type="password"
        placeholder="Password"
      />
      <input className="input-field" placeholder="Company Name" />

      <div style={{ marginTop: "20px" }}>
        <p>Are you an Agency?</p>

        <label>
          <input type="radio" name="agency" /> Yes
        </label>

        <label style={{ marginLeft: "20px" }}>
          <input type="radio" name="agency" /> No
        </label>
      </div>

      <button
        className="btn primary-btn"
        onClick={() => navigate("/profile")}
      >
        Create Account
      </button>
    </div>
  );
}

export default Signup;