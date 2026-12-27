import { useState } from 'react'

function AwsConnection({ region }) {
  const [status, setStatus] = useState('idle')
  const [instances, setInstances] = useState([])
  const [error, setError] = useState('')

  const checkConnection = async () => {
    setStatus('loading')
    setError('')

    try {
      const token = sessionStorage.getItem('cloudops_token')
      const response = await fetch(
        `/api/aws/ec2/instances?region=${encodeURIComponent(region)}`,
        { headers: { Authorization: `Bearer ${token}` } },
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to reach AWS.')
      }

      setInstances(data.instances)
      setStatus('connected')
    } catch (err) {
      setInstances([])
      setError(err.message)
      setStatus('failed')
    }
  }

  return (
    <>
      <div className="aws-connection-status">
        <div>
          <strong>AWS connection</strong>
          <p>Region: {region}</p>
        </div>
        <span className="connection-pending">
          {status === 'connected' ? 'Connected' : 'Not connected'}
        </span>
      </div>

      <button
        className="primary-button"
        type="button"
        onClick={checkConnection}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Checking...' : 'Check connection'}
      </button>

      {error && <div className="auth-message" role="alert">{error}</div>}

      {status === 'connected' && (
        <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
          <p><strong>{instances.length}</strong> EC2 instance(s) found</p>
          <table style={{ width: '100%', textAlign: 'left' }}>
            <thead>
              <tr><th>Name</th><th>Type</th><th>State</th><th>Zone</th></tr>
            </thead>
            <tbody>
              {instances.map((instance) => (
                <tr key={instance.instanceId}>
                  <td>{instance.name}</td>
                  <td>{instance.instanceType}</td>
                  <td>{instance.state}</td>
                  <td>{instance.availabilityZone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

export default AwsConnection
