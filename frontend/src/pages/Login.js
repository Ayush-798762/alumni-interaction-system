import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password);
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2)"
    }}>

      <div style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "15px",
        width: "350px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        textAlign: "center"
      }}>

        <h2 style={{
          marginBottom: "25px",
          color: "#333",
          fontWeight: "600"
        }}>
          Welcome Back 👋
        </h2>

        <p style={{ marginBottom: "20px", color: "#777", fontSize: "14px" }}>
          Login to Alumni Platform
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              outline: "none"
            }}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              outline: "none"
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
              transition: "0.3s"
            }}
          >
            Login
          </button>

        </form>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Don't have an account? <span style={{ color: "#667eea", cursor: "pointer" }}>Sign Up</span>
        </p>

      </div>

    </div>
  );
}

export default Login;