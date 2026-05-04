import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Register Page</h2>

      <div className="form">
        <input className="input" type="text" placeholder="Full Name" />
        <input className="input" type="email" placeholder="Email" />
        <input className="input" type="password" placeholder="Password" />
        <input className="input" type="text" placeholder="Phone Number" />
        <button className="btn register-btn">Register</button>
      </div>

    </div>
  );
}

export default Register;