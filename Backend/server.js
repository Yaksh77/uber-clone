const http = require("http");
const app = require("./app");
const connectDB = require("./db/db");
const PORT = process.env.PORT;

const server = http.createServer(app);
server.listen(PORT, (req, res) => {
  connectDB();
  console.log(`Server is listening at : ${PORT}`);
});
