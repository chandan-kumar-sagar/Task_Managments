const express = require("express");

const app = express();

app.use(express.json());

const employeeRoute = require("./Routes/employeerouter");

app.use("/api/v1/employee", employeeRoute);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "hello hw r u--------",
  });
});

module.exports = app;
