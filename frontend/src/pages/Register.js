import { useState } from "react";
import "../App.css";

function Register({ goToLogin }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password, role })
      });

      const data = await res.json();

      if (data.status === "success") {
        alert("✅ " + data.message);
        goToLogin();
      } else {
        alert("❌ " + data.message);
      }

    } catch (error) {
      alert("Server error ❌");
      console.log(error);
    }
  };

  return (
    <div className="container">

      <div className="card">

        <h2>Register</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="alumni">Alumni</option>
          </select>

          <button type="submit">Register</button>

        </form>

        <p className="link-text">
          Already have an account?{" "}
          <span onClick={goToLogin}>Login</span>
        </p>

      </div>

    </div>
  );
}

export default Register;