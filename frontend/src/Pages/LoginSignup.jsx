import React, { useState, useEffect } from "react";
import "./CSS/LoginSignup.css";

const BASE_URL = "http://localhost:4008";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔄 check login on refresh
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setIsLoggedIn(true);
  }, []);

  // 🔐 Login / Signup
  const handleSubmit = async () => {
    setError("");
    setLoading(true);

    const url =
      state === "Login"
        ? `${BASE_URL}/login`
        : `${BASE_URL}/signup`;

    const body =
      state === "Login"
        ? { email, password }
        : { name, email, password };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // save user
      localStorage.setItem(
        "user",
        JSON.stringify(data.user || { email })
      );

      setIsLoggedIn(true);
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError("Server not reachable");
    }

    setLoading(false);
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setState("Login");
  };

  // ✅ LOGGED IN UI
  if (isLoggedIn) {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
      <div className="loginsignup">
        <div className="loginsignup-container loggedin">
          <h2>Welcome 👋</h2>
          <p className="user-email">{user?.email}</p>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  // 🔓 LOGIN / SIGNUP UI
  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>

        <div className="loginsignup-fields">
          {state === "Signup" && (
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button onClick={handleSubmit} disabled={loading}>
          {loading
            ? "Please wait..."
            : state === "Login"
            ? "Login"
            : "Create Account"}
        </button>

        {state === "Signup" ? (
          <p className="loginsignup-login">
            Already have an account?
            <span onClick={() => setState("Login")}> Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an account?
            <span onClick={() => setState("Signup")}> Click here</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginSignup;