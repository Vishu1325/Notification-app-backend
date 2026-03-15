const twilio = require("../config/twilio.config");

const client = require("twilio")(
  twilio.TwiliioAccountid,
  twilio.TwilioAuthToken,
);

async function sendMessage(toNumber, message) {
  return await client.messages
    .create({
      body: message,
      from: twilio.PhoneNumber,
      to: toNumber,
    })
    .then((message) => message);
}


module.exports = sendMessage;
