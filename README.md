# Swemon

Swemon is a voice-enabled customer support dashboard concept. The dashboard brings account details, call history, and knowledge-base content together, while the server connects phone calls to speech and AI services.

## Highlights

- Dashboard with account and call activity views
- Knowledge-base management
- Twilio voice call integration
- Deepgram speech services and WebSocket media streaming
- MongoDB-backed accounts and call records

## Stack

React, React Router, Express, MongoDB/Mongoose, WebSockets, Twilio, Deepgram

## Project layout

```text
client/   React dashboard
server/   Express API, integrations, and media WebSocket
```

## Run locally

Requirements: Node.js, npm, MongoDB, and credentials for the services you enable.

1. Configure `server/.env` using the variable names below.
2. Start the API:

   ```bash
   cd server
   npm install
   npm start
   ```

3. Start the dashboard in a second terminal:

   ```bash
   cd client
   npm install
   npm start
   ```

The client currently calls `http://localhost:3001`. Phone and speech features also require valid provider credentials and a publicly reachable callback URL when running outside local development.

## Server environment

Create `server/.env` locally and keep credentials private.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/swemon
JWT_SECRET=replace-with-a-long-random-secret
PORT=3001
PUBLIC_URL=https://your-public-callback-host
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-number
MY_PHONE_NUMBER=your-verified-number
DEEPGRAM_API_KEY=your-deepgram-api-key
OMNIROUTE_URL=your-omniroute-endpoint
OMNIROUTE_API_KEY=your-omniroute-api-key
```

## License

No license has been selected yet. All rights remain with the author unless a license is added.
