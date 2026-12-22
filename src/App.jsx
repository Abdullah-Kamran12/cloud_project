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
Release: v1.1 (Automated CI/CD with Jenkins)

      <button onClick={() => setChecks(checks + 1)}>
        Health Checks: {checks}
      </button>
    </main>
  );
}

export default App;
