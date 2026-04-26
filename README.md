# ✈️ SkyTrack Pro - Live Aircraft Tracking System

A production-grade, real-time aircraft tracking platform built with **Spring Boot**, **React.js**, **MySQL**, and **Tailwind CSS**.

![Tech Stack](https://img.shields.io/badge/Spring%20Boot-3.2-brightgreen) ![React](https://img.shields.io/badge/React-19-blue) ![MySQL](https://img.shields.io/badge/MySQL-8.0-orange) ![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-4-cyan)

## 🌟 Features

### Core
- 🗺️ **Live Flight Map** - Interactive full-screen map with real-time plane markers
- ✈️ **40+ Mock Flights** - Realistic flight data with smooth position updates
- 🔍 **Search & Filter** - Search by flight, airline, country with advanced filters
- 📊 **Analytics Dashboard** - Charts showing traffic patterns, airlines, altitude distribution
- 🔐 **JWT Authentication** - Secure login/register with role-based access (USER/ADMIN)
- 💙 **Favorites System** - Save and track your favorite flights
- 🔔 **Alerts System** - Set alerts for landing, departure, delays
- 🏢 **Airport Directory** - 49 airports with details and nearby flights
- 👨‍💼 **Admin Panel** - User management, statistics, audit logs

### UI/UX
- 🌙 Dark mode default with neon blue theme
- 💎 Glassmorphism cards and components
- ⚡ Smooth animations and transitions
- 📱 Fully responsive (mobile + desktop)
- 🎨 Premium modern design

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| Java 17+ | Core language |
| Spring Boot 3.2 | Framework |
| Spring Security | JWT Authentication |
| Spring Data JPA | Database ORM |
| Hibernate | JPA Implementation |
| MySQL 8.0 | Database |
| WebSocket (STOMP) | Real-time updates |
| Lombok | Boilerplate reduction |
| Maven | Build tool |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 19 | UI Framework |
| Vite 6 | Build tool |
| Tailwind CSS 4 | Styling |
| Redux Toolkit | State management |
| React Router 7 | Routing |
| Leaflet.js | Map rendering |
| Recharts | Analytics charts |
| Axios | HTTP client |
| STOMP.js | WebSocket client |

## 🚀 Quick Start

### Prerequisites
- Java 17+ (JDK)
- Node.js 18+
- MySQL 8.0
- Maven 3.8+

### 1. Database Setup

```sql
CREATE DATABASE skytrackpro;
```

The tables are auto-created by Hibernate on first run.

### 2. Backend Setup

```bash
cd backend

# Update MySQL credentials in src/main/resources/application.properties
# Default: username=root, password=root

# Build and run
mvn spring-boot:run
```

Backend starts at `http://localhost:8080`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend starts at `http://localhost:5173`

### 4. Default Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@skytrackpro.com | Admin@123 |
| User | user@skytrackpro.com | User@123 |

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT |
| GET | `/api/auth/profile` | Get current user |

### Flights
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/flights/live` | All live flights |
| GET | `/api/flights/{icao24}` | Flight details |
| GET | `/api/flights/search?query=` | Search flights |
| GET | `/api/flights/region` | Flights in bounding box |

### Favorites
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/favorites` | Get user favorites |
| POST | `/api/favorites/{icao24}` | Add favorite |
| DELETE | `/api/favorites/{id}` | Remove favorite |

### Alerts
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/alerts` | Get user alerts |
| POST | `/api/alerts` | Create alert |
| DELETE | `/api/alerts/{id}` | Remove alert |

### Airports
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/airports` | List all airports |
| GET | `/api/airports/{code}` | Airport details |

### Admin (ADMIN role only)
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/admin/users` | List all users |
| PUT | `/api/admin/users/{id}/toggle-block` | Block/unblock user |
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/logs` | Admin activity logs |

## 📁 Project Structure

```
SkyTrackPRO/
├── backend/
│   └── src/main/java/com/skytrackpro/
│       ├── config/          # Security, WebSocket, CORS
│       ├── controller/      # REST API endpoints
│       ├── dto/             # Request/Response objects
│       ├── entity/          # JPA database entities
│       ├── exception/       # Global error handling
│       ├── repository/      # Data access layer
│       ├── scheduler/       # Periodic flight data fetch
│       ├── security/        # JWT filter & provider
│       └── service/         # Business logic
├── frontend/
│   └── src/
│       ├── api/             # Axios API client
│       ├── components/      # Reusable UI components
│       ├── pages/           # Route page components
│       └── store/           # Redux state management
└── README.md
```

## 🚢 Deployment

### Frontend (Vercel / Netlify)
```bash
cd frontend
npm run build
# Deploy the `dist/` folder
```

Set environment variable: `VITE_API_URL=https://your-backend-url.com`

### Backend (Railway / Render)
1. Push to GitHub
2. Connect to Railway/Render
3. Set environment variables:
   - `SPRING_DATASOURCE_URL`
   - `SPRING_DATASOURCE_USERNAME`
   - `SPRING_DATASOURCE_PASSWORD`
   - `APP_JWT_SECRET`
   - `APP_CORS_ALLOWED_ORIGINS`

## 📄 License

MIT License - Built for educational and portfolio purposes.
