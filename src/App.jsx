import { useState } from 'react'

export default function App() {
  const [checks, setChecks] = useState(0)

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', marginTop: '4rem' }}>
      <h1>Abdullah Cloud DevOps Portal</h1>
      <p data-testid="app-version">Release: v1.0 (Containerized with Docker &amp; Jenkins CI/CD)</p>
      <button type="button" onClick={() => setChecks((c) => c + 1)}>
        Health Checks: {checks}
      </button>
    </main>
  )
}
