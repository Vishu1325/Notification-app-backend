# Payments Notification App

Simple Express API that sends SMS messages using Twilio.

## Setup

1. Install dependencies:
   - `npm install`
2. Create your local env file:
   - Copy `.env.sample` to `.env`
   - Fill in your Twilio credentials and phone number

> Note: `.env` is ignored by git via `.gitignore`. If you previously committed it, run `git rm --cached .env`.

## Run

- `npm start`
- Server starts on `PORT` (default `4000`)

## API

- `GET /home` -> health check
- `POST /sendsms` -> sends an SMS

Example:

```bash
curl -X POST http://localhost:4000/sendsms ^
  -H "Content-Type: application/json" ^
  -d "{\"phonenumber\":\"+911234567890\",\"message\":\"Payment received\"}"
```

## Configuration

See `docs/ENVIRONMENT.md` for required environment variables.

