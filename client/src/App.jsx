import { useState, useEffect } from 'react'
import Header from './components/Header'
import SuccessBox from './components/SuccessBox'
import InfoGrid from './components/InfoGrid'
import WorkflowSection from './components/WorkflowSection'
import Features from './components/Features'
import DeploymentHistory from './components/DeploymentHistory'
import Metrics from './components/Metrics'
import Footer from './components/Footer'
import api from './services/api'

function App() {
  const [deploymentInfo, setDeploymentInfo] = useState(null)
  const [deployments, setDeployments] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchData()
    // Refresh metrics every 5 seconds
    const interval = setInterval(fetchMetrics, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [infoData, deploymentsData, metricsData] = await Promise.all([
        api.getDeploymentInfo(),
        api.getDeployments(),
        api.getMetrics()
      ])
      
      setDeploymentInfo(infoData)
      setDeployments(deploymentsData)
      setMetrics(metricsData)
      setError(null)
    } catch (err) {
      setError('Failed to load deployment information')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchMetrics = async () => {
    try {
      const metricsData = await api.getMetrics()
      setMetrics(metricsData)
    } catch (err) {
      console.error('Failed to fetch metrics:', err)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading deployment information...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
      </div>
    )
  }

  return (
    <div className="container">
      <Header appName={deploymentInfo?.deployment.appName} />
      
      <main>
        <SuccessBox />
        
        {metrics && <Metrics metrics={metrics} />}
        
        {deploymentInfo && <InfoGrid info={deploymentInfo} />}
        
        <WorkflowSection />
        
        {deployments && deployments.length > 0 && (
          <DeploymentHistory deployments={deployments} />
        )}
        
        {deploymentInfo?.features && (
          <Features features={deploymentInfo.features} />
        )}
      </main>
      
      <Footer />
    </div>
  )
}

export default App
