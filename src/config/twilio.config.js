const dotenv = require("dotenv");
dotenv.config();

module.exports = {
  TwiliioAccountid: process.env.TwilioSID,
  TwilioAuthToken: process.env.TwilioToken,
  PhoneNumber: process.env.TwilioPhoneNumber,
};
