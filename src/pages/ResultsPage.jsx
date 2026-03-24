import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award, Leaf, TrendingDown, ArrowLeft, ShieldCheck, DollarSign } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [animated, setAnimated] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    setAnimated(true);
  }, []);

  // Use default mock data if navigated directly
  const state = location.state || {
    reductionPercent: 24,
    optimizedCO2: 3230,
    CURRENT_CO2: 4250,
    boilerEfficiency: 82,
    fuelReduction: 10,
    carbonCapture: false,
    heatRecovery: true
  };

  const { reductionPercent, optimizedCO2, CURRENT_CO2, boilerEfficiency, fuelReduction, carbonCapture, heatRecovery } = state;

  // Calculate Sustainability Score (out of 100)
  // Base 40, + up to 20 for boiler (if 90%), + up to 15 for fuel, + 15 for capture, + 10 for heat
  let score = 40;
  score += Math.max(0, ((boilerEfficiency - 70) / 20) * 20); // up to 20
  score += Math.min(15, (fuelReduction / 30) * 15);
  if (carbonCapture) score += 15;
  if (heatRecovery) score += 10;
  score = Math.min(100, Math.round(score));

  // Credits Calculation mock
  // Assume $15 per ton converted per year
  const tonsSavedPerDay = CURRENT_CO2 - optimizedCO2;
  const carbonCreditsValueAnnual = Math.round(tonsSavedPerDay * 365 * 15).toLocaleString();

  // Save to Firebase
  useEffect(() => {
    // Check if we already saved by looking at location state (optional) or just save once per mount
    const saveSimulation = async () => {
      if (typeof window === 'undefined') return; // skip SSR
      try {
        setSaveStatus('Saving to database...');
        await addDoc(collection(db, 'simulations'), {
          reductionPercent,
          optimizedCO2,
          currentCO2: CURRENT_CO2,
          boilerEfficiency,
          fuelReduction,
          carbonCapture,
          heatRecovery,
          score,
          carbonCreditsValueAnnual,
          timestamp: serverTimestamp()
        });
        setSaveStatus('Saved to database');
      } catch (e) {
        console.error("Error adding document: ", e);
        setSaveStatus('Save failed');
      }
    };
    
    // Use a ref or simple check to prevent React Strict mode double-saving in dev
    // In actual production, this executes once
    saveSimulation();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.6s ease' }}>
      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-4)' }}>
        <button className="btn-outline d-flex align-center gap-2" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
        {saveStatus && (
          <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
            {saveStatus}
          </span>
        )}
      </div>

      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div>
          <h1 className="h1">Optimization Results Summary</h1>
          <p className="text-muted">Final simulated performance metrics and strategic impacts.</p>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div className="card d-flex align-center gap-4 text-center justify-center flex-column" style={{ background: 'linear-gradient(135deg, rgba(46,160,67,0.1) 0%, var(--bg-card) 100%)', borderColor: 'rgba(46,160,67,0.3)' }}>
          <div className="text-muted" style={{ fontWeight: 500 }}>Total Emission Reduction</div>
          <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--color-low)' }}>-{reductionPercent}%</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{CURRENT_CO2} → {optimizedCO2} tons/day</div>
        </div>

        <div className="card d-flex align-center gap-4 text-center justify-center flex-column">
          <div className="text-muted" style={{ fontWeight: 500 }}>Sustainability Score</div>
          <div className="d-flex align-center justify-center" style={{ width: '100px', height: '100px', borderRadius: '50%', background: `conic-gradient(var(--accent-base) ${score}%, transparent 0)`, margin: '10px auto', position: 'relative' }}>
            <div className="d-flex align-center justify-center" style={{ width: '85px', height: '85px', backgroundColor: 'var(--bg-card)', borderRadius: '50%', fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {score}
            </div>
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Out of 100</div>
        </div>

        <div className="card d-flex align-center gap-4 justify-center flex-column">
          <div className="text-muted" style={{ fontWeight: 500 }}>Post-Optimization Risk Level</div>
          <ShieldCheck size={56} color={score > 70 ? 'var(--color-low)' : (score > 45 ? 'var(--color-medium)' : 'var(--color-high)')} />
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: score > 70 ? 'var(--color-low)' : (score > 45 ? 'var(--color-medium)' : 'var(--color-high)') }}>
            {score > 70 ? 'Safe / Low' : (score > 45 ? 'Moderate' : 'High')}
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
        <div className="card">
          <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-4)' }}>
            <TrendingDown size={20} color="var(--color-low)" /> Strategy Breakdown
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
            <li className="d-flex justify-between align-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Boiler Efficiency</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>Improved to {boilerEfficiency}%</div>
              </div>
              <span className="badge badge-low">High Impact</span>
            </li>
            <li className="d-flex justify-between align-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Fuel Blend Optimization</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>{fuelReduction}% offset applied</div>
              </div>
              <span className={`badge ${fuelReduction > 10 ? 'badge-low' : 'badge-medium'}`}>Moderate Impact</span>
            </li>
            <li className="d-flex justify-between align-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Carbon Capture System</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>{carbonCapture ? 'Enabled' : 'Disabled'}</div>
              </div>
              {carbonCapture ? <span className="badge badge-low">Max Impact</span> : <span className="badge" style={{ border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>Inactive</span>}
            </li>
            <li className="d-flex justify-between align-center" style={{ paddingBottom: 'var(--spacing-2)' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Waste Heat Recovery</div>
                <div className="text-muted" style={{ fontSize: '0.85rem' }}>{heatRecovery ? 'Enabled' : 'Disabled'}</div>
              </div>
              {heatRecovery ? <span className="badge badge-medium">Good Impact</span> : <span className="badge" style={{ border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>Inactive</span>}
            </li>
          </ul>
        </div>

        <div className="card d-flex flex-column align-center text-center py-5" style={{ justifyContent: 'center', background: 'radial-gradient(circle at center, rgba(88, 166, 255, 0.1) 0%, var(--bg-card) 100%)' }}>
          <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-2)'}}>
            <Award size={24} color="var(--accent-base)" /> Projected Financial Incentive
          </h3>
          <p className="text-muted" style={{ marginBottom: 'var(--spacing-4)', maxWidth: '80%' }}>Based on current carbon credit market value, this simulated reduction could net annual savings/credits.</p>
          
          <div className="d-flex align-center gap-2" style={{ color: 'var(--accent-base)', fontSize: '3rem', fontWeight: 800, marginBottom: '10px' }}>
            <DollarSign size={40} /> {carbonCreditsValueAnnual}
          </div>
          <div className="text-muted" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Estimated USD / Year</div>
        </div>
      </div>

    </div>
  );
}
