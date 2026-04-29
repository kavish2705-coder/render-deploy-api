# render-deploy-api

A simple Express.js REST API deployed on [Render](https://render.com).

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

### Environment Variables

```
NODE_ENV=production
PORT=10000
```

> The `engines` field in `package.json` ensures Render uses Node.js 18+.
