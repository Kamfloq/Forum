import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

function Register(){
    const {register} = useOutletContext();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!username.trim() || !email.trim() || !password.trim()) {
            setError("Please fill in all fields.");
            return;
        }

        const result = register(username, email, password);

        if (!result.success) {
            setError(result.message);
            return;
        }

        window.location.href = "/";
    }
    return(
        <div className="auth-page">
            <h1>Create an account</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Username" value={username} onChange={event => setUsername(event.target.value)}/>
                <input type="email" placeholder="Email" value={email} onChange={event => setEmail(event.target.value)}/>
                <input type="password" placeholder="Password" value={password} onChange={event => setPassword(event.target.value)}/>
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Register</button>
            </form>
            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}
export default Register;