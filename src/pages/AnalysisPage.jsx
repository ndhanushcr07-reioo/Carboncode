import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Beaker, Settings, Target, AlertCircle, ArrowRight } from 'lucide-react';

const issues = [
  { id: 1, component: 'Boiler Area', problem: 'Poor combustion efficiency due to incorrect air-fuel ratio.', solution: 'Implement AI-driven optimal air-fuel ratio controller.', priority: 'High', impact: '-12% CO₂' },
  { id: 2, component: 'Flue Gas System', problem: 'Scrubbers absorbing 60% less carbon than rated spec.', solution: 'Chemically restock scrubber solvents and clean filters.', priority: 'High', impact: '-20% CO₂' },
  { id: 3, component: 'Turbine Unit', problem: 'Minor steam leak causing continuous heat loss.', solution: 'Seal high-pressure valves during next scheduled downtime.', priority: 'Medium', impact: '-4% CO₂' },
  { id: 4, component: 'Cooling Tower', problem: 'Fan motor operating at sub-optimal VFD frequency.', solution: 'Calibrate Variable Frequency Drive (VFD) parameters.', priority: 'Low', impact: '-1% CO₂' },
];

export default function AnalysisPage() {
  const navigate = useNavigate();
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div>
          <h1 className="h1">Root Cause Analysis</h1>
          <p className="text-muted">Detailed breakdown of emission causes & automated preventative solutions.</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2" onClick={() => navigate('/simulation')}>
          Simulate Fixes <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div className="card d-flex align-center gap-3">
          <div style={{ padding: '12px', background: 'rgba(248, 81, 73, 0.15)', borderRadius: '50%' }}>
            <AlertCircle size={28} color="var(--color-high)" />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>Critical Issues</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>2</div>
          </div>
        </div>
        <div className="card d-flex align-center gap-3">
          <div style={{ padding: '12px', background: 'rgba(210, 153, 34, 0.15)', borderRadius: '50%' }}>
            <Activity size={28} color="var(--color-medium)" />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>Optimization Opportunities</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>4</div>
          </div>
        </div>
        <div className="card d-flex align-center gap-3">
          <div style={{ padding: '12px', background: 'rgba(46, 160, 67, 0.15)', borderRadius: '50%' }}>
            <Target size={28} color="var(--color-low)" />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>Potential Reduction</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-low)' }}>~37% CO₂</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--text-secondary)', fontWeight: 500 }}>Component</th>
              <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--text-secondary)', fontWeight: 500 }}>Identified Problem</th>
              <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--text-secondary)', fontWeight: 500 }}>Recommended Solution</th>
              <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--text-secondary)', fontWeight: 500 }}>Impact</th>
              <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--text-secondary)', fontWeight: 500 }}>Priority</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.2s' }} className="table-row-hover">
                <td style={{ padding: 'var(--spacing-3) var(--spacing-4)', fontWeight: 500 }}>{issue.component}</td>
                <td style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--color-high)', fontSize: '0.95rem' }}>{issue.problem}</td>
                <td style={{ padding: 'var(--spacing-3) var(--spacing-4)', color: 'var(--color-low)', fontSize: '0.95rem' }}>{issue.solution}</td>
                <td style={{ padding: 'var(--spacing-3) var(--spacing-4)', fontWeight: 600 }}>{issue.impact}</td>
                <td style={{ padding: 'var(--spacing-3) var(--spacing-4)' }}>
                  <span className={`badge badge-${issue.priority.toLowerCase()}`}>{issue.priority}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Mini CSS snippet scoped for table hover */}
      <style dangerouslySetInnerHTML={{__html: `
        .table-row-hover:hover {
          background-color: rgba(255,255,255,0.03);
        }
      `}} />
    </div>
  );
}
