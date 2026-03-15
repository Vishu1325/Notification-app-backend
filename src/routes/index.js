const express = require("express");
const messageController = require("../controllers/sendmessage.controller");
const router = express.Router();
router.get("/home", (req, res) => {
  res.send("Hello Hi ");
});
router.post("/sendsms", messageController);
module.exports = router;
