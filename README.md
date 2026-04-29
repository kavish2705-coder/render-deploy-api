# render-deploy-api

A simple Express.js REST API deployed on [Render](https://render.com).

## 🚀 Live URL

> Deployed at: `https://render-deploy-api.onrender.com` *(update after Render gives you the URL)*

## Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Hello World response |
| GET | `/api/health` | Health check |
| GET | `/api/posts` | Sample posts list |

## Local Setup

```bash
npm install
npm run dev   # runs on http://localhost:3000
```

## ☁️ Production Deployment (Render)

### Render Settings

| Setting | Value |
|---------|-------|
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Environment** | `Node` |
| **Node Version** | `>=18.0.0` (via `engines` in `package.json`) |

### Environment Variables (set in Render Dashboard)

```
NODE_ENV=production
PORT=10000
```

> The `engines` field in `package.json` ensures Render uses Node.js 18+.

## 📦 Production Config Checklist

- [x] `engines` field in `package.json` — pins Node.js `>=18.0.0`
- [x] `start` script uses `node server.js` (no nodemon in production)
- [x] `.gitignore` excludes `node_modules`, `.env`, logs, build artifacts
- [x] Port reads from `process.env.PORT` (required by Render)
