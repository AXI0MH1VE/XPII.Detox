import { useState, useCallback } from 'react';

const useXPIIEngine = () => {
  const [project, setProject] = useState({ problem: '', solution: '', value: '' });
  const [claims, setClaims] = useState([]);
  const [isHalted, setIsHalted] = useState(false);

  const halt = useCallback(() => {
    setIsHalted(true);
    // Mock claim generation for demonstration
    setClaims([
      { text: 'Systemic failure reduces efficiency by 40%.' },
      { text: 'Architecture guarantees zero-capital amplification.' },
    ]);
  }, []);

  const resume = useCallback((idx) => {
    setClaims((prev) => prev.filter((_, i) => i !== idx));
    if (claims.length <= 1) {
      setIsHalted(false);
    }
  }, [claims]);

  const verifyClaim = useCallback((idx) => {
    setClaims((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  return {
    project,
    setProject,
    claims,
    setClaims,
    isHalted,
    setIsHalted,
    halt,
    resume,
    verifyClaim,
  };
};

export default useXPIIEngine;
