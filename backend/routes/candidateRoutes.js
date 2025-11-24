const express = require('express');
const {
  getCandidates,
  requestToBecomeCandidate,
  approveCandidate,
  voteCandidate,
} = require('../controllers/candidateController');

const { getCandidateRequests } = require('../controllers/candidateController');



const { jwtMiddleware } = require('../utils/jwt');
const router = express.Router();

router.get('/requests', jwtMiddleware, getCandidateRequests);

// Get all approved candidates (public or authenticated)
router.get('/', getCandidates);

// Request to become a candidate (authenticated user)
router.post('/request', jwtMiddleware, requestToBecomeCandidate);

// Approve candidate request (admin only)
router.post('/approve/:id', jwtMiddleware, approveCandidate);

// Vote for a candidate (authenticated user)
router.post('/vote/:id', jwtMiddleware, voteCandidate);

module.exports = router;
