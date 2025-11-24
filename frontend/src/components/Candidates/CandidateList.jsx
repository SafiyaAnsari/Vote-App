// src/components/Candidates/CandidateList.jsx
import React from "react";
import VoteCard from "../Voting/VoteCard";
import { Grid } from "@mui/material";

const CandidateList = ({ candidates }) => {
  return (
    <Grid container spacing={2}>
      {candidates.map((candidate) => (
        <Grid key={candidate._id} item xs={12} sm={6} md={4}>
          <VoteCard candidate={candidate} />
        </Grid>
      ))}
    </Grid>
  );
};

export default CandidateList;
