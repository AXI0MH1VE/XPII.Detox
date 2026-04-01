import React from 'react';
import useXPIIEngine from './hooks/useXPIIEngine';
import LadderConstructor from './components/LadderConstructor';
import FactualityAudit from './components/FactualityAudit';
import AttributionFooter from './components/AttributionFooter';
import { Activity, ShieldCheck, Database, LayoutDashboard } from 'lucide-react';
import './index.css';

function App() {
  const { project, setProject, claims, isHalted, halt, verifyClaim, resume } = useXPIIEngine();

  return (
    <>
      <header style={{ borderBottom: '1px solid var(--color-border-dark)', padding: '1rem', background: '#ffffff' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Activity color="var(--color-accent-red)" size={28} />
            <div>
              <h1 style={{ fontSize: '1.25rem', lineHeight: 1 }}>XPII.Detox</h1>
              <span style={{ fontSize: '0.65rem', opacity: 0.5, letterSpacing: '0.1em' }}>TRUTH ENGINE // AXIOM HIVE</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', fontWeight: 500 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><LayoutDashboard size={16} /> Console</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Database size={16} /> Knowledge Base</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><ShieldCheck size={16} /> Security Audit</span>
          </div>
        </div>
      </header>

      <main className="container">
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Constructive Logic Analysis</h2>
          <p style={{ opacity: 0.6 }}>Derive deterministic truths through first-principle hierarchical decomposition.</p>
        </div>

        <LadderConstructor 
          project={project} 
          setProject={setProject} 
          onHalt={halt} 
        />

        {isHalted && (
          <FactualityAudit 
            claims={claims} 
            onVerify={verifyClaim} 
          />
        )}
      </main>

      <AttributionFooter />
    </>
  );
}

export default App;
