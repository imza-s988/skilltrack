import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { login } from "../features/auth/authSlice";
export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, error } = useSelector((state) => state.auth);


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    useEffect(() => {
        if (user) {
            navigate("/sessions");
        }
    }, [user, navigate]);


    function handleSubmit(e) {
        e.preventDefault();
        dispatch(login({ email, password }));
    }
    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Hey,Login Here</h1>
                <p className="login-para">Enter Password to access the sessions</p>
                {error && <p className="error-message">{error}</p>}
                <form className="text-label" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="off"
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                    />
                    <button type="submit" className="login-btn">Login</button>
                </form>
            </div>
        </div>

    )
}