function Header({ appName }) {
  return (
    <header>
      <div className="logo">
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="28" fill="#4CAF50" stroke="#fff" strokeWidth="2"/>
          <path d="M20 30 L27 37 L40 20" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <h1>{appName || 'DevOps Dashboard'}</h1>
      <p className="subtitle">Infrastructure as Code - Successfully Deployed!</p>
    </header>
  )
}

export default Header
