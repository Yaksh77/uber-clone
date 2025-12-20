const Captain = require("../models/captain.model");
const captainService = require("../services/captain.service");
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const BlacklistedToken = require("../models/blacklistToken.model");

module.exports.captainRegister = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    console.log(req.body);
    const { fullname, email, password, vehicle } = req.body;

    const isCaptainExist = await Captain.findOne({ email });
    if (isCaptainExist) {
      return res.status(400).json({ message: "Captain already exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const captain = await captainService.createCaptain({
      firstname: fullname.firstname,
      lastname: fullname.lastname,
      email,
      password: hashedPassword,
      color: vehicle.color,
      plate: vehicle.plate,
      capacity: vehicle.capacity,
      vehicleType: vehicle.vehicleType,
    });

    const token = captain.generateAuthToken();
    res
      .status(201)
      .json({ message: "Captain registered successfully", token, captain });
  } catch (error) {
    res.status(500).json({ message: "Error registering captain", error });
  }
};

module.exports.captainLogin = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const captain = await Captain.findOne({ email }).select("+password");

    if (!captain) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await captain.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = captain.generateAuthToken();
    res.cookie("token", token, { httpOnly: true });

    res
      .status(200)
      .json({ message: "Captain logged in successfully", token, captain });
  } catch (error) {
    res.status(500).json({ message: "Error logging in captain", error });
  }
};

module.exports.captainProfile = async (req, res, next) => {
  return res
    .status(200)
    .json({ message: "Captain profile", user: req.captain });
};

module.exports.captainLogout = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization.split(" ")[1];

    await BlacklistedToken.create({ token });
    res.clearCookie("token");

    res.status(200).json({ message: "Captain logged out successfully" });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error logging out captain", error });
  }
};
