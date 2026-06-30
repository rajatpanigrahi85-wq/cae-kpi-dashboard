# CAE KPI Dashboard

A comprehensive team productivity and KPI tracking dashboard where team members log their work activities and managers gain real-time visibility into team performance metrics.

## 🎯 Features

- **Team Member Work Logging**: Track files being worked on, time spent, and current status
- **Manager Dashboard**: Real-time KPI metrics including team productivity, file activity, and workload distribution
- **Contributor Attribution**: See who is working on what and when
- **Performance Metrics**: Track velocity, completion rates, and team efficiency
- **Daily/Weekly/Monthly Reports**: Comprehensive reporting and analytics
- **JWT Authentication**: Secure user authentication and role-based access
- **Docker Support**: One-command deployment with Docker Compose

## 🛠 Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React 18 + TailwindCSS + Recharts
- **Database**: PostgreSQL 15
- **Authentication**: JWT-based
- **Containerization**: Docker + Docker Compose

## 📁 Project Structure

```
cae-kpi-dashboard/
├── backend/              Express API server
│   ├── src/
│   │   ├── routes/       API endpoints
│   │   ├── middleware/   Auth, error handling
│   │   ├── db/          Database connections
│   │   └── index.js     Entry point
│   ├── package.json
│   └── Dockerfile
├── frontend/             React dashboard
│   ├── public/
│   ├── src/
│   │   ├── pages/       Main views
│   │   ├── components/  Reusable UI components
│   │   ├── services/    API clients
│   │   └── App.jsx      Main component
│   ├── package.json
│   └── Dockerfile
├── database/
│   ├── schema.sql       Database schema
│   └── seed.sql         Sample data
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone <repo-url>
cd cae-kpi-dashboard

# Start all services
docker-compose up -d
```

Services will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Database**: localhost:5432

### Local Development

**Backend Setup**

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

**Frontend Setup**

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Team Members
- `GET /api/team-members` - List all team members
- `POST /api/team-members` - Create new team member (Manager only)
- `GET /api/team-members/:id` - Get team member details

### Work Logs
- `POST /api/work-logs` - Create work log entry
- `GET /api/work-logs` - Get work logs with filters
- `GET /api/work-logs/:id` - Get specific work log

### Files
- `GET /api/files` - List files with activity
- `GET /api/files/:id` - Get file details

### KPI Metrics (Manager only)
- `GET /api/metrics/team-summary` - Overall team KPIs
- `GET /api/metrics/individual/:memberId` - Individual performance
- `GET /api/metrics/file-activity` - File activity breakdown
- `GET /api/metrics/daily-report` - Daily report card

## 📱 Dashboard Views

### Manager Dashboard
- Real-time team activity overview
- KPI cards: Tasks completed, Files active, Team utilization, Hours logged
- Team performance trend chart
- File activity table with contributor breakdown
- Individual contributor performance metrics
- Daily/Weekly/Monthly reports

### Team Member View
- Log current work session
- Track files being worked on
- View time spent per file
- Update work status (active/paused/completed)
- View recent work logs

## 📋 Database Schema

Key tables:
- `users` - Team members and managers
- `work_logs` - Individual work session logs
- `work_log_files` - Files associated with each work log
- `files` - Master file registry
- `kpi_snapshots` - Historical KPI data for trends

## 🔐 Default Credentials (Development Only)

**Manager Account:**
- Email: manager@example.com
- Password: (Check seed.sql)

**Developer Accounts:**
- Email: dev1@example.com
- Email: dev2@example.com
- Email: dev3@example.com

⚠️ **Change credentials in production!**

## 📝 Environment Variables

See `.env.example` files in `backend/` and `frontend/` directories.

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=cae_user
DB_PASSWORD=cae_password
DB_NAME=cae_kpi_db
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🐳 Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Rebuild images
docker-compose build --no-cache
```

## 📊 Database Migrations

```bash
# Run migrations
cd backend
npm run migrate
```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 📞 Support

For issues and questions, please open an issue on GitHub.
