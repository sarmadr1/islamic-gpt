# Islamic GPT website starter

This is a starter website with your selected Islamic GPT branding and a chat interface.

## What is included
- Responsive green-and-gold website
- Your selected logo (in `public/islamic-gpt-logo.png`)
- Chat interface and suggested Islamic questions
- Server-side AI connection (the API key is kept on the server)
- Islamic-focused assistant instructions and a caution about scholarly rulings

## Run it on your computer
1. Install Node.js (LTS) from https://nodejs.org/.
2. Extract this folder.
3. Open a terminal in this folder and run: `npm install`
4. Copy `.env.example` to a new file named `.env`.
5. Add your own API key to `.env` after `OPENAI_API_KEY=`.
6. Run: `npm start`
7. Open http://localhost:3000 in your browser.

Never share your API key or put it in website/browser code. API usage may incur charges.
The included model name can be changed in `server.js` if your API account supports a different model.

## Before publishing
- Add rate limits, abuse protection, privacy notice, and monitoring.
- Test refusal of unrelated questions and accuracy of religious references.
- Have qualified scholars review the religious guidance and source policy.
- Deploy the Node.js server to a hosting provider that supports environment variables.
- Add a domain name and HTTPS.
