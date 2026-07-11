const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/create", (req, res) => {
  const token = req.cookies.token;

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log(decoded);

    res.status(200).json({
      message: "Post created successfully!!",
      userId: decoded.id,
    });

  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
});

module.exports = router;