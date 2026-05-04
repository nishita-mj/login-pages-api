import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Signup Page</h2>

      <div className="form">
        <input className="input" type="text" placeholder="Name" />
        <input className="input" type="email" placeholder="Email" />
        <input className="input" type="password" placeholder="Password" />
        <button className="btn signup-btn">Signup</button>
      </div>
    </div>
  );
}

export default Signup;