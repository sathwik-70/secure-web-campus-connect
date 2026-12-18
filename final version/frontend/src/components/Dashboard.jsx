import { useEffect, useRef, useState } from "react";
import { apiRequest, getStoredUser } from "../api";
import Card from "./Card";

function Dashboard() {
  const user = getStoredUser();
  const [posts, setPosts] = useState([]);
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    async function fetchPosts() {
      setLoading(true);
      setError("");
      try {
        const { ok, data } = await apiRequest("/post");
        if (ignore) return;
        if (!ok) {
          setError(data.message || "Failed to load posts.");
          return;
        }
        setPosts(data.data || []);
      } catch {
        if (!ignore) setError("Could not reach backend to fetch posts.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchPosts();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleCreatePost(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("description", description);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const { ok, data } = await apiRequest(
        "/post/createpost",
        { method: "POST", body: formData },
        { auth: true }
      );

      if (!ok) {
        setError(data.message || "Failed to create post.");
        return;
      }

      setPosts((prev) => [data.data, ...prev]);
      setDescription("");
      setImageFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setError("Error creating post.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeletePost(postId) {
    setError("");
    try {
      const { ok, data } = await apiRequest(
        `/post/${postId}`,
        { method: "DELETE" },
        { auth: true }
      );
      if (!ok) {
        setError(data.message || "Could not delete post.");
        return;
      }
      setPosts((prev) => prev.filter((item) => item._id !== postId));
    } catch {
      setError("Error deleting post.");
    }
  }

  return (
    <main className="page-container">
      <h2>Campus Connect Feed</h2>
      <p className="welcome-text">
        Welcome, <strong>{user?.name}</strong> ({user?.email}) — Role:{" "}
        <strong>{user?.role}</strong>
      </p>

      <form className="box create-box" onSubmit={handleCreatePost}>
        <h3>Create a Post</h3>
        {error && <p className="error-msg">{error}</p>}
        <label htmlFor="post-desc">Post Description :</label>
        <textarea
          id="post-desc"
          rows={3}
          maxLength={500}
          placeholder="Share a campus update (max 500 chars)..."
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <label htmlFor="post-img">Attach Image (optional, max 2 MB) :</label>
        <input
          ref={fileInputRef}
          type="file"
          id="post-img"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? "Publishing..." : "Publish Post"}
        </button>
      </form>

      {loading ? (
        <p>Loading posts...</p>
      ) : posts.length === 0 ? (
        <p>No posts yet. Be the first to share an update!</p>
      ) : (
        <div className="cardorder">
          {posts.map((post) => {
            const authorId = post.author?._id;
            const currentUserId = user?.id || user?._id;
            const canDelete =
              user?.role === "admin" || (authorId && authorId === currentUserId);
            return (
              <Card
                key={post._id}
                postId={post._id}
                image={post.imageUrl}
                description={post.description}
                author={post.author}
                createdAt={post.createdAt}
                canDelete={canDelete}
                onDelete={() => handleDeletePost(post._id)}
              />
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Dashboard;
