const express = require("express");
const { PORT } = require("./config/server.config");
const app = express();
const router = require("./routes");
const bodyparser = require("body-parser");
app.use(bodyparser.json());
app.use(bodyparser.text());
app.use("/", router);

app.listen(PORT, () => {
  console.log(`Server is Live on PORT : ${PORT}`);
});
