import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';

const LadderConstructor = ({ project, setProject, onHalt }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-card">
      <div className="ladder-section">
        <label className="ladder-label">1. Problem</label>
        <textarea
          name="problem"
          placeholder="Identify the systemic failure or exposure gap..."
          value={project.problem}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <div className="ladder-section">
        <label className="ladder-label">2. Solution</label>
        <textarea
          name="solution"
          placeholder="Detail the proposed workflow, operational logic, or architectural intervention..."
          value={project.solution}
          onChange={handleChange}
          rows={6}
        />
      </div>

      <div className="ladder-section">
        <label className="ladder-label">3. Value</label>
        <textarea
          name="value"
          placeholder="Definitively outline outcomes and benefits resulting from the execution..."
          value={project.value}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button className="btn-primary" onClick={() => console.log('Deriving Truth...')}>
          Derive Truth
        </button>
        <button className="btn-halt" onClick={onHalt}>
          <ShieldAlert size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
          HALT SESSION
        </button>
      </div>
    </div>
  );
};

export default LadderConstructor;
