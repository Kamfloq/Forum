import { Link } from "react-router-dom";

function Navbar({ darkMode, toggleDarkMode, currentUser, logout }) {
    return (
        <nav className="navbar">
            <Link to="/" className="logo">Forum</Link>

            <div className="nav-links">
                <Link to="/">Home</Link>

                {currentUser ? (
                    <>
                        <Link to="/create-post">Create post</Link>

                        <Link to="/profile" className="profile-link">
                            Hello, {currentUser.username}
                        </Link>

                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}

                <button
                    className="theme-button"
                    onClick={toggleDarkMode}
                >
                    {darkMode ? "Light mode" : "Dark mode"}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;