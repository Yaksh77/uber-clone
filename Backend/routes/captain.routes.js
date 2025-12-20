const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
// const { authCaptain } = require("../middlewares/auth.middleware");
const captainController = require("../controllers/captain.controller");
const { authCaptain } = require("../middlewares/auth.middleware");

router.post(
  "/register",
  [
    body("fullname.firstname").isLength({ min: 3 }),
    body("fullname.lastname").isLength({ min: 3 }),
    body("email").isEmail().withMessage("Please enter a valid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be atleast 6 characters long"),
    body("vehicle.color").isLength({ min: 3 }),
    body("vehicle.plate").isLength({ min: 3 }),
    body("vehicle.capacity").isInt({ min: 1 }),
    body("vehicle.vehicleType").isIn(["car", "auto", "motorcycle"]),
  ],
  captainController.captainRegister
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Please enter a valid email"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be atleast 6 characters long"),
  ],
  captainController.captainLogin
);

router.get("/profile", authCaptain, captainController.captainProfile);

router.get("/logout", authCaptain, captainController.captainLogout);

module.exports = router;
