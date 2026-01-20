# DevOps Dashboard - Full Stack Application

A modern full-stack DevOps infrastructure dashboard built with React, Node.js, and Express. This application displays real-time deployment information, system metrics, and deployment history.

## 🚀 Features

- **Real-time Metrics**: Live CPU, memory, disk usage, and uptime monitoring
- **Deployment Tracking**: View deployment history and status
- **System Information**: Display comprehensive server and network details
- **Responsive Design**: Mobile-friendly interface
- **REST API**: Backend API for data management
- **Modern Stack**: Built with React, Vite, Node.js, and Express

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

## 🏃 Running the Application

### Development Mode (Recommended)

Run both frontend and backend concurrently:
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Run Separately

**Frontend only:**
```bash
npm run dev:client
```

**Backend only:**
```bash
npm run dev:server
```

## 🏗️ Production Build

1. **Build the frontend:**
   ```bash
   npm run build
   ```

2. **Start the production server:**
   ```bash
   npm start
   ```

## 📁 Project Structure

```
contact_information/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service layer
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                  # Node.js backend
│   ├── server.js           # Express server
│   ├── .env                # Environment variables
│   └── package.json
├── index.html.j2           # Original Jinja2 template (legacy)
├── style.css.j2            # Original CSS template (legacy)
└── package.json            # Root package.json
```

## 🔌 API Endpoints

- `GET /api/health` - Server health check
- `GET /api/deployment-info` - Get deployment and system information
- `GET /api/deployments` - Get deployment history
- `GET /api/metrics` - Get real-time system metrics

## 🎨 Technology Stack

**Frontend:**
- React 18
- Vite
- Axios
- React Router DOM

**Backend:**
- Node.js
- Express
- CORS
- dotenv

**Infrastructure (Original):**
- Terraform
- Ansible
- Nginx
- AWS EC2

## 🔧 Configuration

Edit `server/.env` to configure:
```env
PORT=5000
NODE_ENV=development
```

## 📝 Notes

- The original Jinja2 templates (`index.html.j2`, `style.css.j2`) are preserved for reference
- Metrics refresh every 5 seconds automatically
- The backend uses mock data for demonstration purposes
- In production, connect to a real database or monitoring service

## 🚀 Next Steps

- Add authentication and user management
- Integrate with real monitoring tools (Prometheus, Grafana)
- Add database (MongoDB, PostgreSQL)
- Implement WebSocket for real-time updates
- Add deployment pipeline integration
- Create admin dashboard

## 📄 License

MIT
