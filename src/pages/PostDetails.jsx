
import { useState, useEffect } from "react";
import { useParams, Link, useOutletContext, useNavigate } from "react-router-dom";
import Comment from "../components/Comment";

function PostDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState("");

    const {
        localPosts,
        localComments,
        currentUser,
        addComment,
        deletePost
    } = useOutletContext();

    const isLocalPost = localPosts.some(
        post => String(post.id) === id
    );

    const allComments = [
        ...comments,
        ...localComments.filter(
            comment => String(comment.postId) === id
        )
    ];

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);

            const localPost = localPosts.find(
                post => String(post.id) === id
            );

            if (localPost) {
                const users = JSON.parse(localStorage.getItem("users")) || [];

                const localUser = users.find(
                    user => user.id === localPost.userId
                );

                setPost(localPost);
                setUser({
                    name: localUser ? localUser.username : "Unknown user"
                });
                setComments([]);
                setLoading(false);
                return;
            }

            try {
                const postResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${id}`
                );

                if (!postResponse.ok) {
                    setPost(null);
                    setLoading(false);
                    return;
                }

                const postData = await postResponse.json();

                const commentsResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${id}/comments`
                );

                const commentsData = await commentsResponse.json();

                const userResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${postData.userId}`
                );

                const userData = await userResponse.json();

                setPost(postData);
                setUser(userData);
                setComments(commentsData);
            } catch (error) {
                console.log("Error loading post:", error);
                setPost(null);
            }

            setLoading(false);
        };

        fetchData();
    }, [id, localPosts]);

    function handleSubmit(event) {
        event.preventDefault();

        if (!newComment.trim()) {
            return;
        }

        addComment(Number(id), newComment);
        setNewComment("");
    }

    function handleDeletePost() {
        deletePost(post.id);
        navigate("/");
    }

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!post) {
        return <p>Post not found.</p>;
    }

    const isOwner = currentUser && post.userId === currentUser.id;

    return (
        <div className="post-details">

            <Link to="/" className="back-link">
                &larr; Back to discussions
            </Link>

            <div className="post-card">
                <h1>{post.title}</h1>

                <p>{post.body}</p>

                <div className="post-info">
                    <span>Author: {user?.name || "Unknown"}</span>
                </div>

                {isLocalPost && isOwner && (
                    <button
                        className="delete-button"
                        onClick={handleDeletePost}
                    >
                        Delete post
                    </button>
                )}
            </div>

            <h2>Comments ({allComments.length})</h2>

            {currentUser ? (
                <form className="comment-form" onSubmit={handleSubmit}>
                    <textarea
                        placeholder="Write a comment..."
                        value={newComment}
                        onChange={event => setNewComment(event.target.value)}
                        rows="4"
                    />

                    <button type="submit">Add comment</button>
                </form>
            ) : (
                <p className="login-comment">
                    <Link to="/login">Login</Link> to add a comment.
                </p>
            )}

            <div className="comments-container">
                {allComments.map(comment => (
                    <Comment key={comment.id} comment={comment} />
                ))}

                {allComments.length === 0 && (
                    <p>No comments yet.</p>
                )}
            </div>

        </div>
    );
}

export default PostDetails;
