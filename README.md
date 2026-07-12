# MealMind — Smart Meal Planning Platform

A premium food/wellness editorial-style meal planning platform with intelligent anti-repetition recommendations.

## Tech Stack
- **Frontend**: React, Tailwind CSS, React Query, Zustand, Axios
- **Backend**: Node.js, Express, Zod (validation)
- **Database**: MySQL (raw SQL, connection pool)

---

## Getting Started

### 1. Database Setup
Create a MySQL database named `mealmind` and import the schema and seed data:

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE mealmind;"

# Import schema
mysql -u root -p mealmind < db/schema.sql

# Import seed data
mysql -u root -p mealmind < db/seed.sql
```

### 2. Environment Configuration
Create a `.env` file in the root directory and update your MySQL connection details:

```env
# Database configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mealmind
DB_PORT=3306

# JWT Authentication
JWT_SECRET=your-super-secret-jwt-key

# Server settings
PORT=3001
FRONTEND_URL=http://localhost:5173
```

### 3. Install Dependencies
Install all package dependencies:

```bash
npm install
```

### 4. Running the Application
Start both the Express backend server and the Vite React frontend in development mode using a single command:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` and requests to `/api/*` will be proxied automatically to the backend at `http://localhost:3001`.

---

## Core Recommendation Rules (Anti-Repetition Engine)
1. **Veg/Non-Veg Filtering**: Checks the user profile preference. Non-veg selections are strictly manual. Veg selections run through the smart generator.
2. **Category Selection**: Classic/Healthy for breakfast/dinner, Variety Rice/Kolumbu for lunch.
3. **Anti-Repetition Window**: Excludes dishes confirmed in the user's history in the past 7 days, as well as any dishes shown/rejected during the current planning session.
4. **Scoring Engine**: Remaining candidates are scored by inverse recency (meals served longer ago are prioritized) plus a small random jitter (0.9 to 1.1).
5. **Fallback Cascade**: If the candidate pool is empty under the 7-day restriction, the engine automatically relaxes the window: 5 days → 3 days → 1 day → least-recently-served fallback with a UI notification.
6. **Egg & Sides**: Egg-based dishes are excluded from the veg random pool unless specifically requested. Chutneys, gravies, and vegetable side dishes are randomly selected with no anti-repetition filter.
