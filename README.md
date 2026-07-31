# Personal Portfolio Website

Full-stack portfolio built for the Thiranex internship (Task 1).

**Stack:** HTML/CSS/JavaScript (frontend) · Node.js + Express (backend) · MongoDB (database)

---

## 1. What's in here

```
portfolio-project/
├── public/           ← frontend (HTML, CSS, JS) — served directly by Express
│   ├── index.html
│   ├── style.css
│   └── script.js
├── models/           ← MongoDB schemas
│   ├── Project.js
│   └── Message.js
├── routes/
│   └── api.js        ← API routes (GET /api/projects, POST /api/contact)
├── server.js          ← Express server entry point
├── seed.js            ← script to load sample project data into MongoDB
├── .env.example        ← template for your real .env file
└── package.json
```

## 2. Personalize it (do this first)

Before running anything, edit these with your real info:

- `public/index.html` — page title, the "about" paragraph, skills list, footer links
- `public/script.js` — top of the file, `NAME` and `ROLE` constants
- `seed.js` — replace the sample project entries with your real projects

## 3. Set up MongoDB (free tier)

1. Create a free account at MongoDB Atlas (mongodb.com/cloud/atlas)
2. Create a free M0 cluster
3. Under **Database Access**, create a user with a username/password
4. Under **Network Access**, add IP address `0.0.0.0/0` (allow from anywhere — fine for a student project)
5. Click **Connect → Drivers**, copy the connection string
6. Copy `.env.example` to a new file named `.env`, and paste your connection string into `MONGODB_URI`, filling in your username, password, and database name

**Do this on day 1**, not the night before your deadline — Atlas signup and IP whitelisting occasionally take a few minutes to propagate.

## 4. Run it locally

```bash
npm install
npm run seed      # loads your project data into MongoDB (run once, or again after editing seed.js)
npm start         # starts the server
```

Then open `http://localhost:5000` in your browser.

For auto-restart while editing: `npm run dev` (requires `nodemon`, already in devDependencies).

## 5. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/your-username/portfolio-project.git
git push -u origin main
```

`.env` is already excluded via `.gitignore` — never commit your real MongoDB credentials.

## 6. Deploy

This is a single Express app serving both frontend and API, so one deployment covers both.

**Render (recommended, free tier):**
1. New → Web Service → connect your GitHub repo
2. Build command: `npm install`
3. Start command: `npm start`
4. Add an environment variable: `MONGODB_URI` = your connection string
5. Deploy — Render gives you a live URL

**Railway** works the same way if you prefer it.

Deploy a working version early (even before you've personalized everything) so you catch any hosting/env-variable issues with days to spare, not hours.

## 7. Submit

Submit both the live URL and the GitHub repo link on the Thiranex portal.
