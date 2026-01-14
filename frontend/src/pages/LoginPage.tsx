import { useState } from "react";
import apiClient from "../services/apiClient";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("CONSULTANT");
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("");

    try {
      const response = await apiClient.post("/api/auth/login", {
        email,
        role
      });

      localStorage.setItem("dkn_token", response.data.token);
      localStorage.setItem("dkn_user", JSON.stringify(response.data.user));
      setStatus("Logged in successfully.");
    } catch (error: any) {
      const message = error.response?.data?.error || "Login failed";
      setStatus(message);
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <p className="helper">Use your email and select your role to get a token.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Role
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="CONSULTANT">Consultant</option>
            <option value="KNOWLEDGE_CHAMPION">Knowledge Champion</option>
            <option value="GOVERNANCE">Governance</option>
          </select>
        </label>
        <button type="submit">Login</button>
        {status && <div className="notice">{status}</div>}
      </form>
    </div>
  );
};

export default LoginPage;
