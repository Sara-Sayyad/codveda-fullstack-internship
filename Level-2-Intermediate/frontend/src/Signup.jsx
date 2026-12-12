
import { useState } from "react";
import axios from "axios";

function Signup({ onSwitchLogin }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/signup",
                { name, email, password }
            );

            setMessage(response.data.message);
            setName("");
            setEmail("");
            setPassword("");
        } catch (err) {
            setError(
                err.response?.data?.message || "Signup failed. Try again."
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Create Account</h1>
                <p>Register for Student Management System</p>

                {message && <p className="success-message">{message}</p>}
                {error && <p className="error-message">{error}</p>}

                <form onSubmit={handleSignup}>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Create password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                    />

                    <button type="submit">Sign Up</button>
                </form>

                <p>
                    Already have an account?{" "}
                    <button type="button" onClick={onSwitchLogin}>
                        Login
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Signup;
