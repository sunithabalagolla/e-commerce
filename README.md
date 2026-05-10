# ShopNova

ShopNova is a full-stack e-commerce platform I built using the MERN stack (MongoDB, Express, React, Node.js). It supports product browsing, cart management, Razorpay payments, COD orders, real-time stock updates via Socket.io, and a complete admin panel for managing products and orders.

---

## Features

- Browse products by category with live search
- Add to cart and checkout with Razorpay (online payment) or Cash on Delivery
- User accounts with order history
- Real-time stock updates across all connected clients (Socket.io)
- Admin panel — manage products, view and filter orders, upload product images
- JWT-based authentication (separate flows for users and admins)
- Email order confirmation via Nodemailer

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express 5 |
| Database | MongoDB Atlas (Mongoose) |
| Realtime | Socket.io |
| Auth | JWT |
| Payments | Razorpay |
| Image upload | Multer (local / cloud storage) |

---

## Local Setup

### 1. Install dependencies

```bash
# Server
cd server
npm install

# Client
cd client
npm install
```

### 2. Configure environment variables

Create `server/.env`:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=yourpassword
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=your_razorpay_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_RAZORPAY_KEY_ID=rzp_test_...
```

### 3. Run the development servers

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

- Storefront: http://localhost:5173
- Admin panel: http://localhost:5173/admin/login

---

## Deployment

### Frontend → Vercel

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Set root directory to `client`
4. Build command: `npm run build` | Output: `dist`
5. Add environment variables: `VITE_API_URL`, `VITE_RAZORPAY_KEY_ID`

### Backend → Render

1. Create a new **Web Service** at [render.com](https://render.com)
2. Set root directory to `server`
3. Build command: `npm install` | Start command: `node index.js`
4. Add all server `.env` variables in the Render dashboard
5. Set `FRONTEND_URL` to your Vercel deployment URL

---

## Project Structure

```
shopnova/
├── client/          # React + Vite frontend
│   └── src/
│       ├── pages/   # Storefront + admin pages
│       ├── components/
│       ├── context/ # Auth + Cart context
│       └── utils/   # Axios instances
└── server/          # Express API
    ├── controllers/
    ├── middleware/
    ├── models/      # Mongoose schemas
    └── routes/
```
