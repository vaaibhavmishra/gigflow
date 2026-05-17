# GigFlow

A full-stack **Lead Management Dashboard** built with the MERN stack (MongoDB, Express, React, Node.js) and TypeScript.

![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)

## Features

### Core
- **JWT Authentication** — Register, login, protected routes, bcrypt password hashing
- **Role-Based Access Control** — Admin and Sales user roles with different permissions
- **Leads CRUD** — Create, read, update, and delete leads
- **Advanced Filtering** — Filter by status, source, search by name/email, sort by date
- **Backend Pagination** — 10 records per page with skip/limit and metadata
- **Debounced Search** — 400ms debounce for optimized API calls
- **CSV Export** — Export filtered leads as CSV file
- **Dark Mode** — System-aware dark mode with manual toggle
- **Responsive Design** — Works on desktop, tablet, and mobile

### Technical
- **TypeScript** throughout (frontend + backend)
- **Zod** validation on all API inputs
- **Service Layer** pattern (controllers → services)
- **Centralized Error Handling** with custom ApiError class
- **Docker** setup with docker-compose (MongoDB + Server + Client)
- **Mongoose** with proper indexes and text search

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, TailwindCSS v4, Vite, React Router v7 |
| Backend | Node.js, Express, TypeScript, Mongoose |
| Database | MongoDB |
| Auth | JWT, bcrypt |
| Validation | Zod |
| Icons | Lucide React |
| Docker | docker-compose, multi-stage builds |

## Project Structure

```
├── client/                    # React frontend
│   ├── src/
│   │   ├── api/               # Axios instance & API functions
│   │   ├── components/
│   │   │   ├── ui/            # Reusable UI primitives
│   │   │   ├── layout/        # Header, DashboardLayout, ProtectedRoute
│   │   │   └── leads/         # LeadTable, LeadForm, LeadFilters, Pagination
│   │   ├── context/           # AuthContext, ThemeContext
│   │   ├── hooks/             # useDebounce, useLeads
│   │   ├── pages/             # LoginPage, RegisterPage, DashboardPage, LeadDetailPage
│   │   └── types/             # TypeScript interfaces
│   ├── Dockerfile
│   └── nginx.conf
│
├── server/                    # Express backend
│   ├── src/
│   │   ├── config/            # env.ts, db.ts
│   │   ├── controllers/       # auth.controller, lead.controller
│   │   ├── middleware/        # auth, authorize, validate, errorHandler
│   │   ├── models/            # User, Lead (Mongoose)
│   │   ├── routes/            # auth.routes, lead.routes
│   │   ├── services/          # auth.service, lead.service
│   │   ├── types/             # enums, schemas, express.d.ts
│   │   └── utils/             # ApiError, ApiResponse
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd educase-assignmnet
```

### 2. Environment Setup
```bash
cp .env.example .env
# Edit .env with your values (especially JWT_SECRET)
```

### 3. Install Dependencies
```bash
# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 4. Seed the Database (Optional)
```bash
cd server
npm run seed
```
This creates demo users:
- **Admin**: admin@gigflow.com / Admin123!
- **Sales**: sales@gigflow.com / Sales123!

### 5. Run Development Servers
```bash
# Terminal 1 — Server
cd server && npm run dev

# Terminal 2 — Client
cd client && npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8000

### Docker Setup
```bash
docker-compose up --build
```
- Frontend: http://localhost:3000
- Backend: http://localhost:8000

## API Documentation

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login & get JWT | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Leads

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/api/leads` | List leads (filtered, paginated) | Yes | admin, sales |
| GET | `/api/leads/:id` | Get single lead | Yes | admin, sales |
| POST | `/api/leads` | Create lead | Yes | admin, sales |
| PUT | `/api/leads/:id` | Update lead | Yes | admin, sales |
| DELETE | `/api/leads/:id` | Delete lead | Yes | admin only |
| GET | `/api/leads/export/csv` | Export as CSV | Yes | admin, sales |

### Query Parameters (GET /api/leads)

| Param | Type | Description |
|-------|------|-------------|
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10) |
| status | string | Filter: New, Contacted, Qualified, Lost |
| source | string | Filter: Website, Instagram, Referral |
| search | string | Search by name or email |
| sort | string | latest or oldest |

### Response Format
```json
{
  "success": true,
  "message": "Leads fetched successfully",
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 47,
    "totalPages": 5
  }
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 8000 |
| MONGO_URI | MongoDB connection string | mongodb://localhost:27017/gigflow |
| JWT_SECRET | JWT signing secret | (required) |
| JWT_EXPIRES_IN | Token expiry | 7d |
| NODE_ENV | Environment | development |
| CLIENT_URL | Frontend URL (CORS) | http://localhost:5173 |

## RBAC Permissions

| Action | Admin | Sales |
|--------|-------|-------|
| View all leads | ✅ | ❌ (own only) |
| Create leads | ✅ | ✅ |
| Edit any lead | ✅ | ❌ (own only) |
| Delete leads | ✅ | ❌ |
| Export CSV | ✅ | ✅ (own only) |

## License
MIT
