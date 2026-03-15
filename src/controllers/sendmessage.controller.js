const sendMessage = require("../twilio");

async function createMessage(req, res) {
  const phonenumber = req.body.phonenumber;
  const message = req.body.message;
  const msg = await sendMessage(phonenumber, message);
  res.json({ "Message ID": msg.sid });
}

module.exports = createMessage;
