import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    const handleLogin = () => {

        if (!username || !password) {

            alert("Enter credentials");

            return;
        }

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        localStorage.setItem(
            "username",
            username
        );

        navigate("/dashboard");
    };

    return (

        <div className="auth-container">

            <div className="auth-box">

                <h1>
                    Welcome Back
                </h1>

                <p>
                    Login to continue
                </p>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) =>
                        setUsername(
                            e.target.value
                        )
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                />

                <button
                    onClick={handleLogin}
                >
                    Login
                </button>

                <p className="auth-switch">

                    Don't have account?

                    <Link to="/register">
                        Register
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Login;