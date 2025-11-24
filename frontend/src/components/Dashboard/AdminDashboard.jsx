// src/components/Dashboard/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import API from "../../api/axios";
import { Typography, Box, CircularProgress, Button } from "@mui/material";

const AdminDashboard = () => {
  const [candidateRequests, setCandidateRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCandidateRequests = async () => {
    try {
      const { data } = await API.get("/candidates/requests");
      setCandidateRequests(data);
    } catch (error) {
      console.error("Error fetching candidate requests", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidateRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      await API.post(`/candidates/approve/${id}`);
      setCandidateRequests(candidateRequests.filter((req) => req._id !== id));
    } catch (error) {
      console.error("Error approving candidate request", error);
    }
  };

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      <Typography variant="h6" mb={2}>
        Candidate Requests
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : candidateRequests.length === 0 ? (
        <Typography>No candidate requests at the moment.</Typography>
      ) : (
        candidateRequests.map((candidate) => (
       <Box key={candidate._id} mb={2} p={2} border={1} borderRadius={2}>
         <Typography>
           {candidate.name} - {candidate.user.email}
        </Typography>
          <Button
            variant="contained"
            onClick={() => handleApprove(candidate._id)}  // use candidate._id (from Candidate collection)
              sx={{ mt: 1 }}
             >
            Approve
             </Button>
          </Box>
          ))

      )}
    </Box>
  );
};

export default AdminDashboard;
