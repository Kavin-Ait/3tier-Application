import { useState } from "react";

function App() {
  const [mode, setMode] = useState("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const API_URL = "http://13.206.188.5:5000";

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration successful! You can now login.");
        setName("");
        setEmail("");
        setPassword("");
        setMode("login");
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Backend connection failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Login successful! Welcome ${data.user.name}`);
        setEmail("");
        setPassword("");
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Backend connection failed");
    }
  };

  return (
    <div>
      {mode === "register" ? (
        <>
          <h1>User Registration - CI/CD Test</h1>

          <form onSubmit={handleRegister}>
            <div>
              <label>Name: </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <br />

            <div>
              <label>Email: </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <br />

            <div>
              <label>Password: </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength="6"
              />
            </div>

            <br />

            <button type="submit">Register</button>
          </form>

          <br />

          <button
            type="button"
            onClick={() => {
              setMode("login");
              setMessage("");
              setName("");
              setEmail("");
              setPassword("");
            }}
          >
            Already have an account? Login
          </button>
        </>
      ) : (
        <>
          <h1>User Login</h1>

          <form onSubmit={handleLogin}>
            <div>
              <label>Email: </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <br />

            <div>
              <label>Password: </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <br />

            <button type="submit">Login</button>
          </form>

          <br />

          <button
            type="button"
            onClick={() => {
              setMode("register");
              setMessage("");
              setEmail("");
              setPassword("");
            }}
          >
            New user? Register
          </button>
        </>
      )}

      <p>{message}</p>
    </div>
  );
}

export default App;
