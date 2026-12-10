
import { Link, useOutletContext } from "react-router-dom";

function Profile() {
    const {
        currentUser,
        localPosts,
        localComments,
        deletePost,
        deleteComment
    } = useOutletContext();

    const userPosts = localPosts.filter(
        post => post.userId === currentUser.id
    );

    const userComments = localComments.filter(
        comment => comment.userId === currentUser.id
    );

    return (
        <div className="profile-page">

            <div className="profile-card">
                <h1>My profile</h1>

                <div className="profile-info">
                    <p>
                        <strong>Username:</strong> {currentUser.username}
                    </p>

                    <p>
                        <strong>Email:</strong> {currentUser.email}
                    </p>

                    <p>
                        <strong>Posts:</strong> {userPosts.length}
                    </p>

                    <p>
                        <strong>Comments:</strong> {userComments.length}
                    </p>
                </div>
            </div>

            <section className="profile-section">
                <h2>My posts ({userPosts.length})</h2>

                {userPosts.length === 0 ? (
                    <p>You haven't created any posts yet.</p>
                ) : (
                    <div className="posts-container">
                        {userPosts.map(post => (
                            <div className="profile-item" key={post.id}>
                                <Link
                                    to={`/posts/${post.id}`}
                                    className="profile-item-link"
                                >
                                    <h3>{post.title}</h3>
                                    <p>{post.body}</p>
                                    <span>
                                        {new Date(post.date).toLocaleDateString()}
                                    </span>
                                </Link>

                                <button
                                    className="delete-button"
                                    onClick={() => deletePost(post.id)}
                                >
                                    Delete post
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section className="profile-section">
                <h2>My comments ({userComments.length})</h2>

                {userComments.length === 0 ? (
                    <p>You haven't written any comments yet.</p>
                ) : (
                    <div className="comments-container">
                        {userComments.map(comment => (
                            <div className="profile-item" key={comment.id}>
                                <Link
                                    to={`/posts/${comment.postId}`}
                                    className="profile-item-link"
                                >
                                    <h3>Comment on a discussion</h3>
                                    <p>{comment.body}</p>
                                </Link>

                                <button
                                    className="delete-button"
                                    onClick={() => deleteComment(comment.id)}
                                >
                                    Delete comment
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
}

export default Profile;
