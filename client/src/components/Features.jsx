function Features({ features }) {
  return (
    <div className="features">
      <h3>✨ Features Implemented</h3>
      <div className="feature-list">
        {features.map((feature, index) => (
          <span key={index} className="badge">✓ {feature}</span>
        ))}
      </div>
    </div>
  )
}

export default Features
