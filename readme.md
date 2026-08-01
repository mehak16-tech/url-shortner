# 🔗 URL Shortener

A full-stack, highly performant URL Shortener built with React, Node.js, Express, PostgreSQL, and Redis. It allows users to create short links, customize aliases, and track advanced analytics like device and browser usage.

## ✨ Features

- **Custom Short URLs**: Generate random short links or choose your own custom aliases.
- **User Authentication**: Secure sign-up and login system using JWT and bcrypt.
- **Advanced Analytics**: Track click counts, browser types, and device information for every link.
- **High Performance**: Redis caching ensures lightning-fast URL redirects.
- **Dashboard**: Manage your shortened URLs, view analytics, and delete old links.
- **Responsive UI**: Beautiful, modern interface built with React and Tailwind CSS.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Server**: Node.js with Express.js
- **Database**: PostgreSQL (managed via Prisma ORM)
- **Caching**: Redis (Upstash)
- **Authentication**: JSON Web Tokens (JWT)
- **Utilities**: ua-parser-js (for analytics)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- Redis instance (e.g., Upstash)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following variables:
   ```env
   DATABASE_URL="your_postgresql_connection_string"
   REDIS_URL="your_redis_connection_string"
   JWT_SECRET="your_super_secret_jwt_key"
   BASE_URL="http://localhost:3000" # Your backend URL
   ```
4. Run Prisma migrations to set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL="http://localhost:3000/api"
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

## 🌍 Deployment

- **Frontend**: Designed to be deployed on **Vercel**. Be sure to set the Framework Preset to `Vite` in the Vercel dashboard to handle SPA routing correctly.
- **Backend**: Can be deployed on **Render**, DigitalOcean, or any Node.js hosting provider. Make sure to update the `BASE_URL` environment variable to match your live backend domain.
- **Database/Cache**: NeonDB (PostgreSQL) and Upstash (Redis) are recommended for serverless database deployments.

## 📄 License
This project is licensed under the MIT License.