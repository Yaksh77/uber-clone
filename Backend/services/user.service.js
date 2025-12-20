const User = require("../models/user.model");

module.exports.createUser = async ({
  firstname,
  lastname,
  email,
  password,
}) => {
  if (!firstname || !lastname || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  const user = new User({
    fullname: {
      firstname,
      lastname,
    },
    email,
    password,
  });

  return user;
};
