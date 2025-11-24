// src/components/Voting/VoteCard.jsx
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  CircularProgress,
  Alert,
} from "@mui/material";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const VoteCard = ({ candidate, onVoteSuccess, userHasVoted }) => {
  const [localVotes, setLocalVotes] = useState(candidate.votes || 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { user, updateUser } = useAuth();

  const handleVote = async () => {
    if (userHasVoted) {
      setError("You have already voted!");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await API.post(`/candidates/vote/${candidate._id}`);

      // Immediately update local state
      setLocalVotes((prev) => prev + 1);
      setSuccess(true);

      // Update user status in context
      updateUser({ isVoted: true });

      // Notify parent component to refresh all candidates
      if (onVoteSuccess) {
        onVoteSuccess();
      }

      // Clear success message after 2 seconds
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      const message = err.response?.data?.message || "Voting failed";
      setError(message);
      console.error("Vote error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: 4,
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          {candidate.name}
        </Typography>

        <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" color="textSecondary">
            Votes:
          </Typography>
          <Chip
            label={localVotes}
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />
        </Box>

        {/* Vote Status */}
        {userHasVoted && (
          <Chip
            label="✓ You voted"
            color="success"
            size="small"
            sx={{ mt: 1 }}
          />
        )}

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mt: 2, fontSize: "0.85rem" }}>
            {error}
          </Alert>
        )}

        {/* Success Message */}
        {success && (
          <Alert severity="success" sx={{ mt: 2, fontSize: "0.85rem" }}>
            Vote recorded successfully!
          </Alert>
        )}
      </CardContent>

      <Box sx={{ p: 2, borderTop: "1px solid #eee" }}>
        <Button
          fullWidth
          variant={userHasVoted ? "outlined" : "contained"}
          color="primary"
          onClick={handleVote}
          disabled={userHasVoted || loading}
          sx={{
            transition: "all 0.2s ease",
            opacity: userHasVoted ? 0.6 : 1,
          }}
        >
          {loading ? (
            <CircularProgress size={20} />
          ) : userHasVoted ? (
            "Already Voted"
          ) : (
            "Vote"
          )}
        </Button>
      </Box>
    </Card>
  );
};

export default VoteCard;