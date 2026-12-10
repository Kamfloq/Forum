
import { useOutletContext } from "react-router-dom";

function Comment({ comment }) {
    const { currentUser, deleteComment } = useOutletContext();

    const isOwner = currentUser && comment.userId === currentUser.id;

    return (
        <div className="comment">
            <h4>{comment.name}</h4>

            <p>{comment.body}</p>

            <span>{comment.email}</span>

            {isOwner && (
                <button
                    className="delete-button"
                    onClick={() => deleteComment(comment.id)}
                >
                    Delete comment
                </button>
            )}
        </div>
    );
}

export default Comment;
