const User = require("../models/user.model");

module.exports.createUser = async ({
  firstname,
  lastname,
  email,
  password,
}) => {
  if (!firstname || !lastname || !email || !password) {
    throw new Error("All fields are required");
  }

  const user = new User({
    fullname: {
      firstname,
      lastname,
    },
    email,
    password,
  });

  await user.save();
  return user;
};
