import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Format: Bearer TOKEN
    const cleanToken = token.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET);

    // Attach user id to request
    req.userId = decoded.id;

    next();

  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};