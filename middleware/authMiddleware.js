const jwt = require("jsonwebtoken");

const protectRoute = (req, res, next) => {
  // 🍪 Read the token directly out of the incoming browser cookies
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not authorized! No token capsule found." });
  }

  try {
    // Verify token validity against your master secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "cosmic_super_secret_key_123");
    
    // Attach the verified user details to the request object
    req.user = decoded;
    
    next(); // Pass control to your task controller endpoints!
  } catch (error) {
    return res.status(401).json({ message: "Session expired or invalid token orbit." });
  }
};

// 🌟 CRITICAL FIX: Explicitly export protectRoute so the router can grab it!
module.exports = protectRoute;