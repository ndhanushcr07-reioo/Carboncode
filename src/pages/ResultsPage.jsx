import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award, TrendingDown, ArrowLeft, ShieldCheck, DollarSign, Activity } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { usePlant } from '../context/PlantContext';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedPlant } = usePlant();
  const [animated, setAnimated] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    // Stagger animation
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const state = location.state || {
    reductionPercent: 24,
    optimizedCO2: 3230,
    CURRENT_CO2: selectedPlant?.co2 || 4250,
    score: 82
  };

  const { reductionPercent, optimizedCO2, CURRENT_CO2 } = state;
  const score = Math.min(100, Math.max(0, Math.round(state.score)));

  // Financial incentive mock calculation
  const tonsSavedPerDay = CURRENT_CO2 - optimizedCO2;
  const carbonCreditsValueAnnual = Math.round(tonsSavedPerDay * 365 * 15).toLocaleString();

  useEffect(() => {
    const saveSimulation = async () => {
      try {
        setSaveStatus('Recording to National Database...');
        await addDoc(collection(db, 'simulations'), {
          plantId: selectedPlant?.id || 'unknown',
          plantName: selectedPlant?.name || 'Unknown',
          reductionPercent,
          optimizedCO2,
          currentCO2: CURRENT_CO2,
          score,
          carbonCreditsValueAnnual,
          timestamp: serverTimestamp()
        });
        setSaveStatus('Logged to National Database');
      } catch (e) {
        setSaveStatus('Logging failed');
      }
    };
    saveSimulation();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ opacity: animated ? 1 : 0, transform: animated ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}>
      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-4)' }}>
        <button className="btn-outline d-flex align-center gap-2" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={16} /> Dashboard
        </button>
        {saveStatus && (
          <span className="badge" style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-secondary)', border: '1px solid var(--border-light)' }}>
            {saveStatus}
          </span>
        )}
      </div>

      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div>
          <h1 className="h1">Optimization Audit Complete</h1>
          <p className="text-muted">Final simulated performance metrics for {selectedPlant?.name || 'the facility'}.</p>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: 'var(--spacing-5)' }}>
        
        {/* Total Reduction Card with Progress Bar */}
        <div className="card d-flex align-center gap-4 text-center justify-center flex-column" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: 'var(--color-low)' }} />
          <div className="text-muted" style={{ fontWeight: 500 }}>Total CO₂ Reduction</div>
          <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--color-low)' }}>-{reductionPercent}%</div>
          <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-3)' }}>{CURRENT_CO2} → {optimizedCO2} tons/day</div>
          
          <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-main)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${Math.min(100, reductionPercent * 2)}%`, backgroundColor: 'var(--color-low)', transition: 'width 1.5s ease-out' }} />
          </div>
        </div>

        {/* Score Card */}
        <div className="card d-flex align-center gap-4 text-center justify-center flex-column">
          <div className="text-muted" style={{ fontWeight: 500 }}>Sustainability Index Score</div>
          <div className="d-flex align-center justify-center" style={{ width: '110px', height: '110px', borderRadius: '50%', background: `conic-gradient(var(--accent-base) ${animated ? score : 0}%, var(--bg-main) 0)`, margin: '10px auto', transition: 'background 1.5s ease' }}>
            <div className="d-flex align-center justify-center" style={{ width: '90px', height: '90px', backgroundColor: 'var(--bg-card)', borderRadius: '50%', fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
              {score}
            </div>
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Out of 100</div>
        </div>

        {/* Risk Level Card */}
        <div className="card d-flex align-center gap-3 justify-center flex-column" style={{ background: score > 70 ? 'linear-gradient(135deg, rgba(16,185,129,0.05) 0%, var(--bg-card) 100%)' : 'var(--bg-card)' }}>
          <div className="text-muted" style={{ fontWeight: 500 }}>Post-Optimization Risk</div>
          <div className={score > 70 ? 'pulse-green' : (score > 45 ? 'pulse-yellow' : 'pulse-red')} style={{ borderRadius: '50%', padding: '10px' }}>
            <ShieldCheck size={56} color={score > 70 ? 'var(--color-low)' : (score > 45 ? 'var(--color-medium)' : 'var(--color-high)')} />
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: score > 70 ? 'var(--color-low)' : (score > 45 ? 'var(--color-medium)' : 'var(--color-high)') }}>
            {score > 70 ? 'Safe Compliance' : (score > 45 ? 'Moderate Exposure' : 'High Penalty Risk')}
          </div>
        </div>

      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
        
        {/* Impact Logs */}
        <div className="card">
          <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-4)' }}>
            <Activity size={20} color="var(--accent-base)" /> Simulated Adjustments
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
            <li className="d-flex justify-between align-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>System Algorithms Executed</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>Dynamic component limits applied</div>
              </div>
              <span className="badge badge-low">Success</span>
            </li>
            <li className="d-flex justify-between align-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Hardware Modifications</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>Virtual hardware toggles active</div>
              </div>
              <span className="badge badge-medium">Active</span>
            </li>
            <li className="d-flex justify-between align-center" style={{ paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Net Emitted Output Shift</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>Calculated geometric reduction</div>
              </div>
              <span className="badge badge-low">Verified</span>
            </li>
          </ul>
        </div>

        {/* Financial Incentive */}
        <div className="card d-flex flex-column align-center text-center py-5" style={{ justifyContent: 'center', background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.05) 0%, var(--bg-card) 100%)', border: '1px solid var(--border-focus)' }}>
          <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-2)'}}>
            <Award size={24} color="var(--accent-base)" /> Projected Carbon Value
          </h3>
          <p className="text-muted" style={{ marginBottom: 'var(--spacing-4)', maxWidth: '85%' }}>
            Based on current domestic carbon credit spot pricing, this simulated reduction nets substantial annual capital returns.
          </p>
          
          <div className="d-flex align-center gap-2" style={{ color: 'var(--accent-base)', fontSize: '3rem', fontWeight: 800, marginBottom: '10px', textShadow: '0 4px 15px rgba(59, 130, 246, 0.2)' }}>
            <DollarSign size={40} /> {carbonCreditsValueAnnual}
          </div>
          <div className="text-muted" style={{ fontSize: '0.9rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>Estimated USD / Year</div>
        </div>

      </div>
    </div>
  );
}
