import { useEffect, useState } from "react";
import API from "../api/api";
import { toast } from "react-toastify";

export default function Comments({ postId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${postId}`);
      setComments(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch comments.");
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await API.post(`/comments/${postId}`, { content: newComment });
      toast.success("Comment added!");
      setNewComment("");
      fetchComments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add comment.");
    }
  };

  const handleDeleteComment = async (id) => {
    try {
      await API.delete(`/comments/${id}`);
      toast.success("Comment deleted!");
      fetchComments();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete comment.");
    }
  };

  return (
    <div style={{ marginTop: "1.5rem" }}>
      <h4 style={{ marginBottom: "0.75rem" }}>Comments</h4>

      {/* Add comment input */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <button
          onClick={handleAddComment}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      {/* Comments list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {comments.map((c) => (
          <div
            key={c._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "0.75rem 1rem",
              backgroundColor: "#f9f9f9",
              boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <p style={{ margin: 0 }}>{c.content}</p>
              <small style={{ color: "#555" }}>{c.user?.username || "Anonymous"}</small>
            </div>
            <button
              onClick={() => handleDeleteComment(c._id)}
              style={{
                background: "transparent",
                border: "none",
                color: "#e74c3c",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
