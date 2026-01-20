import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import os from 'os';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data (In production, this would come from a database or external APIs)
const getSystemInfo = () => ({
  deployment: {
    appName: 'DevOps Infrastructure Dashboard',
    version: '2.0.0',
    deploymentDate: new Date().toLocaleDateString(),
    server: os.hostname()
  },
  system: {
    os: `${os.type()} ${os.release()}`,
    architecture: os.arch(),
    processor: os.cpus().length,
    memory: (os.totalmem() / (1024 ** 3)).toFixed(2)
  },
  network: {
    hostname: os.hostname(),
    privateIp: getPrivateIp(),
    publicIp: 'Fetched from external service',
    port: 80
  },
  technologies: {
    infrastructure: 'AWS EC2',
    provisioning: 'Terraform',
    configuration: 'Ansible',
    webServer: 'Nginx',
    frontend: 'React',
    backend: 'Node.js/Express'
  },
  features: [
    'SSH Key Authentication',
    'Security Groups',
    'Automated Provisioning',
    'Configuration Management',
    'Service Handlers',
    'Custom Templates',
    'React Frontend',
    'REST API'
  ]
});

// Helper function to get private IP
const getPrivateIp = () => {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('/api/deployment-info', (req, res) => {
  res.json(getSystemInfo());
});

app.get('/api/deployments', (req, res) => {
  // Mock deployment history
  res.json([
    {
      id: 1,
      date: '2026-01-18',
      version: '1.9.0',
      status: 'success',
      duration: '3m 45s'
    },
    {
      id: 2,
      date: '2026-01-19',
      version: '1.9.5',
      status: 'success',
      duration: '4m 12s'
    },
    {
      id: 3,
      date: '2026-01-20',
      version: '2.0.0',
      status: 'success',
      duration: '5m 30s'
    }
  ]);
});

app.get('/api/metrics', (req, res) => {
  res.json({
    cpu: Math.random() * 100,
    memory: Math.random() * 100,
    disk: Math.random() * 100,
    uptime: process.uptime()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
});
