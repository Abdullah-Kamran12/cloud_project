import { useState } from 'react';

function App() {
  const [checks, setChecks] = useState(0);

  return (
    <main style={{
      fontFamily: 'system-ui, sans-serif',
      textAlign: 'center',
      marginTop: '4rem'
    }}>
      <h1>Abdullah Cloud DevOps Portal</h1>

      <p>Release: v1.0 (Containerized with Docker & Jenkins CI/CD)</p>

      <button onClick={() => setChecks(checks + 1)}>
        Health Checks: {checks}
      </button>
    </main>
  );
}

export default App;
