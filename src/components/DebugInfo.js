import React from 'react';

const DebugInfo = ({ projects }) => {
  const [localStorageData, setLocalStorageData] = React.useState(null);

  React.useEffect(() => {
    const data = localStorage.getItem('todoProjects');
    setLocalStorageData(data ? JSON.parse(data) : null);
  }, [projects]);

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'rgba(0,0,0,0.8)', 
      color: 'white', 
      padding: '10px', 
      borderRadius: '5px',
      fontSize: '12px',
      maxWidth: '300px',
      zIndex: 1000
    }}>
      <h4>Debug Info:</h4>
      <p>Projects in state: {projects.length}</p>
      <p>Projects in localStorage: {localStorageData ? localStorageData.length : 0}</p>
      <button 
        onClick={() => {
          console.log('Current projects:', projects);
          console.log('localStorage data:', localStorageData);
        }}
        style={{ marginTop: '5px', padding: '5px' }}
      >
        Log to Console
      </button>
    </div>
  );
};

export default DebugInfo;
