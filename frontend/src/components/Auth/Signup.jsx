import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    console.log("Signup submitting:", { name, email, password });

    // Timeout fallback: stop loading after 10 sec if no response
    const timer = setTimeout(() => {
      console.error("Signup timeout - stopping loading");
      setLoading(false);
      setError("Signup timed out. Please try again.");
    }, 10000);

    try {
      const { data } = await API.post("/users/signup", { name, email, password }, { timeout: 10000 });
      clearTimeout(timer);
      console.log("Signup response:", data);

      login(data.user, data.token);
      console.log("Login done, navigating...");
      navigate("/");
    } catch (err) {
      clearTimeout(timer);
      console.error("Signup error:", err);
      setError(err.response?.data?.message || "Signup failed");
      setLoading(false);
    }
  };

  return (
    <Box maxWidth={400} mx="auto" mt={4} p={3} boxShadow={3} borderRadius={2}>
      <Typography variant="h5" mb={3} align="center">
        Signup
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Name"
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={loading}
        />
        <TextField
          fullWidth
          label="Email"
          type="email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
        />
        {error && (
          <Typography color="error" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          disabled={loading}
        >
          {loading ? "Signing up..." : "Signup"}
        </Button>
      </form>
    </Box>
  );
};

export default Signup;
