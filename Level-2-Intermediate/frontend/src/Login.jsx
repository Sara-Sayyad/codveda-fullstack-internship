
import { useState } from "react";
import axios from "axios";

function Login({ onLogin, onSwitchSignup }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password }
            );

            onLogin(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Try again."
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Welcome Back!</h1>
                <p>Login to your Student Management System</p>

                {error && <p className="error-message">{error}</p>}

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>
                </form>

                <p>
                    Don't have an account?{" "}
                    <button type="button" onClick={onSwitchSignup}>
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;
