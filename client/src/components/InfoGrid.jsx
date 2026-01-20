function InfoGrid({ info }) {
  const { deployment, system, network, technologies } = info

  return (
    <div className="info-grid">
      <div className="info-card">
        <h3>📋 Deployment Details</h3>
        <ul>
          <li><strong>Application:</strong> {deployment.appName}</li>
          <li><strong>Version:</strong> {deployment.version}</li>
          <li><strong>Deployed:</strong> {deployment.deploymentDate}</li>
          <li><strong>Server:</strong> {deployment.server}</li>
        </ul>
      </div>

      <div className="info-card">
        <h3>🖥️ System Information</h3>
        <ul>
          <li><strong>OS:</strong> {system.os}</li>
          <li><strong>Architecture:</strong> {system.architecture}</li>
          <li><strong>Processor:</strong> {system.processor} cores</li>
          <li><strong>Memory:</strong> {system.memory} GB</li>
        </ul>
      </div>

      <div className="info-card">
        <h3>🌐 Network Information</h3>
        <ul>
          <li><strong>Hostname:</strong> {network.hostname}</li>
          <li><strong>Private IP:</strong> {network.privateIp}</li>
          <li><strong>Public IP:</strong> {network.publicIp}</li>
          <li><strong>Port:</strong> {network.port}</li>
        </ul>
      </div>

      <div className="info-card">
        <h3>⚙️ Technologies Used</h3>
        <ul>
          <li><strong>Infrastructure:</strong> {technologies.infrastructure}</li>
          <li><strong>Provisioning:</strong> {technologies.provisioning}</li>
          <li><strong>Configuration:</strong> {technologies.configuration}</li>
          <li><strong>Web Server:</strong> {technologies.webServer}</li>
          <li><strong>Frontend:</strong> {technologies.frontend}</li>
          <li><strong>Backend:</strong> {technologies.backend}</li>
        </ul>
      </div>
    </div>
  )
}

export default InfoGrid
