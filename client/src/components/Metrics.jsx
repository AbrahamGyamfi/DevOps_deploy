function Metrics({ metrics }) {
  const formatUptime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="metrics-grid">
      <div className="metric-card">
        <div className="metric-label">CPU Usage</div>
        <div className="metric-value">{metrics.cpu.toFixed(1)}%</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Memory Usage</div>
        <div className="metric-value">{metrics.memory.toFixed(1)}%</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Disk Usage</div>
        <div className="metric-value">{metrics.disk.toFixed(1)}%</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Uptime</div>
        <div className="metric-value" style={{ fontSize: '1.5em' }}>
          {formatUptime(metrics.uptime)}
        </div>
      </div>
    </div>
  )
}

export default Metrics
