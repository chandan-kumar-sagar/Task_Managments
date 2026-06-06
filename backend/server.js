require("dotenv").config();
const app = require("./app");

const connectDb = require("./config/db");
connectDb();

const Port = process.env.PORT || process.env.port || 3000;

app.listen(Port, () => {
  console.log("server is running on the port " + Port);
});
