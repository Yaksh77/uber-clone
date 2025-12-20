const { default: mongoose } = require("mongoose");

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGODB_URI);
  if (conn) {
    console.log("DB Connected successfully");
  }
};
module.exports = connectDB;
