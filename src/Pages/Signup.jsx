import { Link, useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="auth">
      <form onSubmit={handleSubmit}>

        <h2>Sign Up</h2>

        <input
          type="text"
          placeholder="Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>Register</button>

        <p>
          Already Registered?
          <Link to="/"> Login</Link>
        </p>

      </form>
    </div>
  );
}

export default Signup;