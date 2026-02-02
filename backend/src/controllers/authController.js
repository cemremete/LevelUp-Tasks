const userService = require('../services/userService');

async function register(req, res, next) {
  try {
    const { username, email, password } = req.validatedBody;
    const result = await userService.createUser(username, email, password);
    res.status(201).json(result);
  } catch (err) {
    // pass to error handler
    next(err);
  }
}

async function login(req, res, next) {
  // TODO: add rate limiting here to prevent brute force
  try {
    const { email, password } = req.validatedBody;
    const result = await userService.loginUser(email, password);
    
    console.log(`User logged in: ${email}`);
    res.json(result);
  } catch (err) {
    console.error('Login failed:', err.message);
    next(err);
  }
}

async function getMe(req, res, next) {
  try {
    const user = await userService.getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    // shouldn't really happen but just in case
    console.error('Error fetching user:', err);
    return res.status(500).json({ error: 'Failed to fetch user data' });
  }
}

async function updateProfile(req, res, next) {
  const userId = req.user.userId;
  const updates = req.validatedBody;
  
  try {
    const updatedUser = await userService.updateUser(userId, updates);
    res.json(updatedUser);
  } catch (err) {
    next(err);
  }
}

async function logout(req, res) {
  // with jwt there's not much to do server-side
  // client should just delete the token
  // TODO: implement token blacklist for better security
  res.json({ message: 'Logged out successfully' });
}

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  logout
};
