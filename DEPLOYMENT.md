# Deployment Guide

This guide covers deploying the MERN stack E-commerce application with recommendations to production using Render/Railway (Backend) and Vercel (Frontend).

## Prerequisites
- MongoDB Atlas account
- Vercel account
- Render or Railway account
- GitHub account

---

## 1. MongoDB Atlas Setup
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Go to **Database Access** and create a new database user. Keep the password secure.
3. Go to **Network Access** and add IP `0.0.0.0/0` to allow connections from anywhere (or whitelist your backend server IP).
4. Click **Connect** on your cluster, choose "Connect your application", and copy the connection string. Replace `<password>` with the password you created.

---

## 2. Backend Deployment (e.g., Render)

### Prepare Backend
In your `backend` directory, your `package.json` should have:
```json
"scripts": {
  "start": "node server.js"
}
```

### Environment Variables
You will need to set these in your hosting provider's dashboard:
- `MONGO_URI`: The connection string from MongoDB Atlas.
- `JWT_SECRET`: A secure, random string (e.g., generate via `openssl rand -base64 32`).
- `NODE_ENV`: `production`
- `PORT`: `5000` (optional, most hosts provide their own port).

### Deployment Steps
1. Push your code to a GitHub repository.
2. Log in to [Render](https://render.com) and create a new **Web Service**.
3. Connect your GitHub repo.
4. Set the Root Directory to `backend` (if you structured it as a monorepo). Otherwise, ensure the web service targets the backend code.
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Add your Environment Variables.
8. Click **Deploy**. Note the generated URL (e.g., `https://ecommerce-api.onrender.com`).

---

## 3. Frontend Deployment (Vercel)

### Prepare Frontend
1. Open `frontend/src/services/api.js`.
2. Update the `baseURL` to point to your new deployed backend URL.
```javascript
const api = axios.create({
  baseURL: 'https://ecommerce-api.onrender.com/api', // Your backend URL!
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### Deployment Steps
1. Push the updated frontend code to GitHub.
2. Log in to [Vercel](https://vercel.com) and click **Add New** -> **Project**.
3. Import your GitHub repository.
4. Set the Framework Preset to **Vite** (Vercel auto-detects this usually).
5. If using a monorepo structure, set the **Root Directory** to `frontend`.
6. Click **Deploy**.

## Post Deployment
Access your frontend via the Vercel URL. You can register an account, inspect the database on MongoDB Atlas (to optionally set the `isAdmin` flag to true for your user), and start adding products!
