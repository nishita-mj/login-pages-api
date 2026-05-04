import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    return (
        <div className="container">
            <h2>Login Page</h2>

            <div className="form">
                <input className="input" type="email" placeholder="Email" />
                <input className="input" type="password" placeholder="Password" />
                <button className="btn login-btn">Login</button>
            </div>

        </div>
    );
}

export default Login;