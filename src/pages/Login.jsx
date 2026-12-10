import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

function Login(){
    const {login} = useOutletContext();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        const result = login(email, password);
        if (!result.success) {
            setError(result.message);
            return;
        }
        window.location.href = "/";
    }
    return(
        <div className="auth-page">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Email" value={email} onChange={event => setEmail(event.target.value)}/>
                <input type="password" placeholder="Password" value={password} onChange={event => setPassword(event.target.value)}/>
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Login</button>
            </form>
            <p>
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}
export default Login;