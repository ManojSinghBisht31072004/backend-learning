const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { username, email, password } = req.body;

  
  const isUserAlreadyExists = await userModel.findOne({
    email,
  })

  if(isUserAlreadyExists) {
    return res.status(409).json({
      message: "User Already Exits !!"
    })
  }
//Create User
const user = await userModel.create({
  username,
  email,
  password,
});

//Generate JWT Token
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  // Store the token in cookie
  res.cookie("token",token)
  
  //Send response
  res.status(201).json({
    message: "User register Successfully",
    user
  });
}

module.exports = { registerUser };
