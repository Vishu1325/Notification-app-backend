# Environment variables

Create a `.env` file in the project root (next to `package.json`). Use `.env.sample` as a template.

## Required

- `PORT`
  - The port Express listens on (example: `4000`)
- `TwilioSID`
  - Twilio Account SID
- `TwilioToken`
  - Twilio Auth Token
- `TwilioPhoneNumber`
  - A Twilio phone number in E.164 format (example: `+12345678900`)

## Notes

- The code loads environment variables via `dotenv` in `src/config/server.config.js` and `src/config/twilio.config.js`.
- Keep `.env` out of git; only commit `.env.sample`.

