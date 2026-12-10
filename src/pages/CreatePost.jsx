import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
function CreatePost() {
    const { addPost } = useOutletContext();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        if (!title.trim() || !body.trim()) {
            setError("Please fill in all fields.");
            return;
        }
        addPost(title, body);
        window.location.href = "/";
    }
    return (
        <div className="auth-page">
            <h1>Create a new discussion</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Discussion title" value={title} onChange={event => setTitle(event.target.value)}/>
                <textarea placeholder="Write your discussion..." value={body} onChange={event => setBody(event.target.value)} rows="8"/>
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Publish post</button>
            </form>
            <p>
                <Link to="/">Back to discussions</Link>
            </p>
        </div>
    );
}
export default CreatePost;
