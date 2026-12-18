import { useState } from "react";
import "../App.css";
import { apiRequest } from "../api";

function Card({
  postId,
  image,
  description,
  author,
  createdAt,
  initialLikes = 0,
  canDelete = false,
  onDelete,
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentsLoaded, setCommentsLoaded] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);

  const handleLike = () => {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  };

  const toggleComments = async () => {
    const next = !showComments;
    setShowComments(next);
    if (next && !commentsLoaded) {
      setLoadingComments(true);
      setCommentError("");
      try {
        const { ok, data } = await apiRequest(`/comment/${postId}`);
        if (ok) {
          setComments(data.data || []);
          setCommentsLoaded(true);
        } else {
          setCommentError(data.message || "Could not load comments.");
        }
      } catch {
        setCommentError("Could not load comments.");
      } finally {
        setLoadingComments(false);
      }
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setCommentError("");

    try {
      const { ok, data } = await apiRequest(
        `/comment/${postId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: commentText }),
        },
        { auth: true }
      );
      if (ok) {
        setComments((prev) => [...prev, data.data]);
        setCommentsLoaded(true);
        setCommentText("");
      } else {
        setCommentError(data.message || "Could not add comment.");
      }
    } catch {
      setCommentError("Network error while adding comment.");
    }
  };

  return (
    <div className="card">
      <div className="card-meta">
        <span>
          Posted by <strong>{author?.name || "Campus User"}</strong> (
          {author?.role || "student"})
        </span>
        {createdAt && <span>{new Date(createdAt).toLocaleString()}</span>}
      </div>

      {image && <img src={image} alt="Post attachment" className="card-image" />}
      <p className="card-desc">{description}</p>

      <div className="card-actions">
        <button type="button" className="like-btn" onClick={handleLike}>
          {liked ? "❤️" : "🤍"} {likes} Likes
        </button>
        <button type="button" className="like-btn" onClick={toggleComments}>
          💬 {showComments ? "Hide Comments" : "Comments"}
        </button>
        {canDelete && (
          <button type="button" className="delete-btn" onClick={onDelete}>
            Delete
          </button>
        )}
      </div>

      {showComments && (
        <div className="comments-box">
          {commentError && <p className="error-msg">{commentError}</p>}
          {loadingComments ? (
            <p>Loading comments...</p>
          ) : comments.length === 0 ? (
            <p>No comments yet.</p>
          ) : (
            <ul className="comments-list">
              {comments.map((c) => (
                <li key={c._id}>
                  <strong>{c.author?.name || "User"}:</strong> {c.text}
                </li>
              ))}
            </ul>
          )}

          <form className="comment-form" onSubmit={handleAddComment}>
            <input
              type="text"
              placeholder="Write a comment..."
              maxLength={300}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Card;
