import React from 'react';
import { AlertCircle, ShieldCheck } from 'lucide-react';

const FactualityAudit = ({ claims, onVerify }) => {
  return (
    <div className="glass-card" style={{ marginTop: '2rem', borderColor: 'var(--color-accent-red)' }}>
      <h3 style={{ color: 'var(--color-accent-red)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <AlertCircle size={24} />
        FACTUALITY AUDIT (HALT DETECTED)
      </h3>
      
      {claims.length === 0 ? (
        <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.5 }}>
          No active claims requiring manual audit.
        </div>
      ) : (
        <ul style={{ listStyle: 'none' }}>
          {claims.map((claim, idx) => (
            <li key={idx} style={{ padding: '1rem', borderBottom: '1px solid var(--color-border-dark)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="badge-red" style={{ fontSize: '0.7rem', verticalAlign: 'middle', marginRight: '0.5rem' }}>UNVERIFIED</span>
                <span style={{ fontWeight: 500 }}>{claim.text}</span>
              </div>
              <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }} onClick={() => onVerify(idx)}>
                Approve & Resume
              </button>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: '#666', borderTop: '1px solid var(--color-border-dark)', paddingTop: '1rem' }}>
        <p><strong>Note:</strong> All claims above have triggered a system halt due to insufficient evidence mapping or lack of deterministic traceability.</p>
        <p><em>Requirement: Operator (NMG) must verify each claim to proceed with the execution.</em></p>
      </div>
    </div>
  );
};

export default FactualityAudit;
