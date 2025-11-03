
# TasteNow v2 - MintPeach Edition (Dynamic images via Unsplash)

Features:
- Manual location search (type a city like 'Udaipur') - filters restaurants via mock API
- 25 restaurants served by Express mock API (server/data/restaurants.json)
- Bookmark (Saved) page (localStorage)
- Canvas superimpose with draggable TasteNow logo + share/download
- Mock OTP: enter any 10-digit mobile, OTP = 123456 to login
- Mint + Peach theme, always-visible sidebar, Framer Motion animations

Run locally:
1. npm install
2. npm run server   # starts mock API on http://localhost:4000
3. npm run dev      # starts frontend (Vite) - open the URL shown

Notes:
- Images are loaded from Unsplash source (requires internet): source.unsplash.com/1200x800/?restaurant,cafe,food&sig=1
- To make fully offline, request me to bundle images locally (zip will be larger).
Published Link:
https://taste-now-ten.vercel.app/
