
import { Link } from "react-router-dom";

function PostCard({ post, user }) {
    return (
        <Link to={`/posts/${post.id}`} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>

            <div className="post-info">
                <span>Author: {user?.name || "Unknown"}</span>
                <span>
                    Posted on: {new Date(post.date).toLocaleDateString()}
                </span>
            </div>
        </Link>
    );
}

export default PostCard;
