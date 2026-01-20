function DeploymentHistory({ deployments }) {
  return (
    <div className="deployment-history">
      <h3>📅 Recent Deployments</h3>
      {deployments.map((deployment) => (
        <div key={deployment.id} className="deployment-item">
          <div>
            <strong>Version {deployment.version}</strong> - {deployment.date}
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span>{deployment.duration}</span>
            <span className="status">{deployment.status}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DeploymentHistory
