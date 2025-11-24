// src/components/Dashboard/UserDashboard.jsx
import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import {
  Typography,
  Box,
  Button,
  CircularProgress,
  Grid,
  Card,
  Alert,
  Chip,
} from "@mui/material";
import VoteCard from "../Voting/VoteCard";
import CandidateRequest from "../Candidates/CandidateRequest";
import { useAuth } from "../../context/AuthContext";

const UserDashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestSent, setRequestSent] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { user } = useAuth();

  const fetchCandidates = async () => {
    try {
      const { data } = await API.get("/candidates");
      setCandidates(data);
    } catch (error) {
      console.error("Error fetching candidates:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleVoteSuccess = async () => {
    // Refresh candidates list to show updated vote counts
    setRefreshing(true);
    await fetchCandidates();
    setRefreshing(false);
  };

  const handleRequestSubmit = () => {
    setRequestSent(true);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome, {user?.name}
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 2 }}>
          Browse and vote for your preferred candidate
        </Typography>

        {/* Vote Status */}
        {user?.isVoted ? (
          <Alert severity="info" sx={{ width: "fit-content" }}>
            <Chip
              label="✓ You have already voted"
              color="success"
              icon="✓"
            />
          </Alert>
        ) : (
          <Alert severity="warning" sx={{ width: "fit-content" }}>
            You can vote for only one candidate
          </Alert>
        )}
      </Box>

      {/* Candidates Grid */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Candidates List
          {refreshing && <CircularProgress size={20} sx={{ ml: 2 }} />}
        </Typography>

        {candidates.length === 0 ? (
          <Card sx={{ p: 3 }}>
            <Typography color="textSecondary" align="center">
              No candidates available at the moment.
            </Typography>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {candidates.map((candidate) => (
              <Grid item xs={12} sm={6} md={4} key={candidate._id}>
                <VoteCard
                  candidate={candidate}
                  onVoteSuccess={handleVoteSuccess}
                  userHasVoted={user?.isVoted || false}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Become Candidate Section */}
      <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid #eee" }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Interested in Running?
        </Typography>

        {!requestSent ? (
          <CandidateRequest onRequestSubmit={handleRequestSubmit} />
        ) : (
          <Alert severity="success">
            Your request to become a candidate has been submitted. An admin will
            review your request soon.
          </Alert>
        )}
      </Box>
    </Box>
  );
};

export default UserDashboard;