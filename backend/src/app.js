const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const leadsRoutes = require("./routes/leads");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/leads", leadsRoutes);

app.get("/", (req, res) => {
  res.send("Mini CRM Running ");
});

module.exports = app;