import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Select Option</h1>

      <div className="btn-group">
        <button className="btn" onClick={() => navigate("/login")}>
          Login
        </button>

        <button className="btn" onClick={() => navigate("/signup")}>
          Signup
        </button>

        <button className="btn" onClick={() => navigate("/register")}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Home;