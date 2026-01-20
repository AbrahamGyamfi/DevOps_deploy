function WorkflowSection() {
  const steps = [
    {
      number: 1,
      title: 'Terraform',
      description: 'Provision EC2 instance, security groups, and SSH keys'
    },
    {
      number: 2,
      title: 'Ansible',
      description: 'Install and configure Nginx web server'
    },
    {
      number: 3,
      title: 'Deploy',
      description: 'Deploy web application and verify'
    }
  ]

  return (
    <div className="workflow-section">
      <h3>📊 Deployment Workflow</h3>
      <div className="workflow">
        {steps.map((step, index) => (
          <>
            <div key={step.number} className="workflow-step">
              <div className="step-number">{step.number}</div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
            {index < steps.length - 1 && (
              <div key={`arrow-${index}`} className="workflow-arrow">→</div>
            )}
          </>
        ))}
      </div>
    </div>
  )
}

export default WorkflowSection
