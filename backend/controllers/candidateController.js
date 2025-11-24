const Candidate = require('../models/Candidate');
const User = require('../models/User');

// Get all approved candidates
exports.getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find({ approved: true }).populate('user', 'name email');
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.requestToBecomeCandidate = async (req, res) => {
  try {
    const userId = req.user.id;

    // Check if candidate exists for this user
    let existingCandidate = await Candidate.findOne({ user: userId });
    const user = await User.findById(userId);

    if (existingCandidate || user.isCandidate || user.candidateRequest)
      return res.status(400).json({ message: 'Candidate request already submitted or you are a candidate' });

    // Mark request in user document
    user.candidateRequest = true;
    await user.save();

    const newCandidate = new Candidate({
        user: userId,
        name: user.name,  // pass user's name here
        approved: false,
        votes: 0,
        });

    await newCandidate.save();

    res.json({ message: 'Candidate request submitted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin approves candidate request
exports.approveCandidate = async (req, res) => {
    console.log('Approving candidate ID:', req.params.id);
  try {
    if (req.user.role !== 'admin')
      return res.status(403).json({ message: 'Access denied' });

    const candidateId = req.params.id;
    const candidate = await Candidate.findById(candidateId);

    if (!candidate) return res.status(404).json({ message: 'Candidate not found' });

    candidate.approved = true;
    await candidate.save();

    // Also update user's flags
    const user = await User.findById(candidate.user);
    user.isCandidate = true;
    user.candidateRequest = false;
    await user.save();

    res.json({ message: 'Candidate approved' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// User votes for a candidate
exports.voteCandidate = async (req, res) => {
  try {
    const userId = req.user.id;
    const candidateId = req.params.id;

    const user = await User.findById(userId);
    if (user.isVoted) return res.status(400).json({ message: 'User already voted' });

    const candidate = await Candidate.findById(candidateId);
    if (!candidate || !candidate.approved)
      return res.status(404).json({ message: 'Candidate not found or not approved' });

    candidate.votes += 1;
    await candidate.save();

    user.isVoted = true;
    await user.save();

    res.json({ message: 'Vote successful' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCandidateRequests = async (req, res) => {
  try {
    // Retrieve Candidate docs (approved: false) and populate user info
    const requests = await Candidate.find({ approved: false }).populate('user', 'name email');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
