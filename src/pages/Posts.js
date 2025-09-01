import { useEffect, useState } from "react";
import API from "../api/api";
import Comments from "../components/Comments";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const [editingPost, setEditingPost] = useState(null);
  const [editData, setEditData] = useState({ title: "", content: "" });

  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch posts.");
    }
  };

  const handleNewPostChange = (e) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const handleCreatePost = async () => {
    try {
      await API.post("/posts", newPost, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewPost({ title: "", content: "" });
      fetchPosts();
      toast.success("Post created successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to create post.");
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await API.delete(`/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
      toast.success("Post deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete post.");
    }
  };

  const handleEditClick = (post) => {
    setEditingPost(post._id);
    setEditData({ title: post.title, content: post.content });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleUpdatePost = async (id) => {
    try {
      await API.patch(`/posts/${id}`, editData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingPost(null);
      fetchPosts();
      toast.success("Post updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update post.");
    }
  };

  if (loading) return <p>Loading posts...</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", fontFamily: "Arial, sans-serif" }}>
      {/* Create Post Box */}
      {isLoggedIn && (
        <>
          <h2 style={{ marginBottom: "1rem" }}>✍️ Create Post</h2>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "1.2rem",
              marginBottom: "2rem",
              backgroundColor: "#fdfdfd",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
          >
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={newPost.title}
              onChange={handleNewPostChange}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
            <textarea
              name="content"
              placeholder="Write your thoughts..."
              value={newPost.content}
              onChange={handleNewPostChange}
              style={{
                width: "100%",
                height: "120px",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                resize: "vertical",
              }}
            />
            <button
              onClick={handleCreatePost}
              style={{
                padding: "10px 16px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              ➕ Add Post
            </button>
          </div>
        </>
      )}

      {/* Posts List */}
      <h2 style={{ marginBottom: "1rem" }}>📌 All Posts</h2>
      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "1.2rem",
            marginBottom: "1.5rem",
            backgroundColor: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            wordWrap: "break-word",
            whiteSpace: "pre-wrap",
          }}
        >
          {editingPost === post._id ? (
            <>
              <input
                type="text"
                name="title"
                value={editData.title}
                onChange={handleEditChange}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
              <textarea
                name="content"
                value={editData.content}
                onChange={handleEditChange}
                style={{
                  width: "100%",
                  height: "120px",
                  padding: "10px",
                  marginBottom: "12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  resize: "vertical",
                }}
              />
              <button
                onClick={() => handleUpdatePost(post._id)}
                style={{
                  padding: "8px 14px",
                  marginRight: "10px",
                  backgroundColor: "#2196F3",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                💾 Save
              </button>
              <button
                onClick={() => setEditingPost(null)}
                style={{
                  padding: "8px 14px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                ✖ Cancel
              </button>
            </>
          ) : (
            <>
              <h3 style={{ margin: "0 0 8px 0" }}>{post.title}</h3>
              <p style={{ whiteSpace: "pre-wrap", marginBottom: "12px" }}>{post.content}</p>
              <p style={{ fontSize: "0.9em", color: "#555" }}>
                ✍️ Author: {post.author?.username || "Unknown"}
              </p>
              <p style={{ fontSize: "0.8em", color: "#777" }}>
                📅 Posted on{" "}
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              {post.updatedAt !== post.createdAt && (
                <p style={{ fontSize: "0.75em", color: "#999" }}>
                  🔄 Updated on{" "}
                  {new Date(post.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              )}
              {isLoggedIn && (
                <div style={{ marginTop: "10px" }}>
                  <button
                    onClick={() => handleEditClick(post)}
                    style={{
                      padding: "6px 12px",
                      marginRight: "8px",
                      backgroundColor: "#FF9800",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    ✏ Edit
                  </button>
                  <button
                    onClick={() => handleDeletePost(post._id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#f44336",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    🗑 Delete
                  </button>
                </div>
              )}
            </>
          )}

          {/* Comments */}
          <div style={{ marginTop: "1rem" }}>
            <Comments
              postId={post._id}
              cardStyle={{
                border: "1px solid #eee",
                borderRadius: "10px",
                padding: "10px",
                marginTop: "8px",
                backgroundColor: "#fafafa",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
