// src/pages/Home.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="80vh"
      textAlign="center"
      px={3}
    >
      <Typography variant="h3" gutterBottom>
        Welcome to the Voting App
      </Typography>
      <Typography variant="h6" mb={4}>
        Vote for your favorite candidate or become a candidate yourself!
      </Typography>
      <Box>
        <Button
          component={Link}
          to="/login"
          variant="contained"
          size="large"
          sx={{ mx: 1 }}
        >
          Login
        </Button>
        <Button
          component={Link}
          to="/signup"
          variant="outlined"
          size="large"
          sx={{ mx: 1 }}
        >
          Signup
        </Button>
      </Box>
    </Box>
  );
};

export default Home;
