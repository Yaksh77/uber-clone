const { validationResult } = require("express-validator");
const User = require("../models/user.model");
const uesrService = require("../services/user.service");

module.exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const { fullname, email, password } = req.body;
    const hashedPassword = await User.hashedPassword(password);

    const user = await uesrService.createUser({
      firstname: fullname.firstname,
      lastname: fullname.lastname,
      email,
      password: hashedPassword,
    });

    const token = user.generateAuthToken();

    res
      .status(201)
      .json({ message: "User registered successfully", token, user });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
};
