// src/components/Candidates/CandidateRequest.jsx
import React, { useState } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";
import API from "../../api/axios";

const CandidateRequest = ({ onRequestSubmit }) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [requesting, setRequesting] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setRequesting(true);
    try {
      await API.post("/candidates/request", { name });
      onRequestSubmit();
    } catch (err) {
      setError(err.response?.data?.message || "Request failed");
    } finally {
      setRequesting(false);
    }
  };

  return (
    <Box mt={4} p={2} boxShadow={2} borderRadius={2}>
      <Typography variant="h6" mb={2}>
        Request to Become a Candidate
      </Typography>
      <TextField
        label="Your Full Name"
        fullWidth
        margin="normal"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {error && <Typography color="error">{error}</Typography>}
      <Button
        variant="contained"
        disabled={requesting || !name.trim()}
        onClick={handleSubmit}
        sx={{ mt: 2 }}
      >
        Submit Request
      </Button>
    </Box>
  );
};

export default CandidateRequest;
