export default function Home() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center", // centers vertically
        padding: "2rem",
        textAlign: "center",
      }}
    >
      {/* Hero Section */}
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          color: "#2E8B57",
          marginBottom: "1rem",
        }}
      >
        Welcome to 📝 BlogApp
      </h1>
      <p
        style={{
          maxWidth: "600px",
          fontSize: "1.1rem",
          color: "#333",
          marginBottom: "2rem",
          lineHeight: "1.6",
        }}
      >
        Share your thoughts, read inspiring posts from others, and join a
        growing community of writers. Create an account to start writing your
        own posts today!
      </p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "1rem" }}>
        <a
          href="/posts"
          style={{
            padding: "12px 20px",
            backgroundColor: "#4CAF50",
            color: "#fff",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#2E8B57")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#4CAF50")
          }
        >
          Explore Posts
        </a>
        <a
          href="/register"
          style={{
            padding: "12px 20px",
            backgroundColor: "#fff",
            color: "#2E8B57",
            border: "2px solid #2E8B57",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#2E8B57";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#fff";
            e.currentTarget.style.color = "#2E8B57";
          }}
        >
          Get Started
        </a>
      </div>
    </div>
  );
}