# NiclaGPT

This is Nicla Colomberotto’s AI clone chatbot, built with Next.js and deployed on Vercel.

## Run locally
1. Clone this repo
2. Run `npm install`
3. Add a `.env.local` file with:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```
4. Run `npm run dev`

## Deploy on Vercel
1. Push this repo to GitHub
2. In Vercel, create a new project → import from GitHub
3. Add Environment Variable:
   - Name: `OPENAI_API_KEY`
   - Value: (your key from https://platform.openai.com)
4. Deploy → get your live link
