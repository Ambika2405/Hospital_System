import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const handleRegister = () => {

        if (
            !username ||
            !email ||
            !password
        ) {

            alert("Fill all fields");

            return;
        }

        alert("Registration Successful");

        navigate("/login");
    };

    return (

        <div className="auth-container">

            <div className="auth-box">

                <h1>
                    Create Account
                </h1>

                <p>
                    Register to continue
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
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(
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
                    onClick={handleRegister}
                >
                    Register
                </button>

                <p className="auth-switch">

                    Already have account?

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Register;