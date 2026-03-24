import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Sliders, Zap, CheckCircle2, Play, Lightbulb } from 'lucide-react';
import './SimulationPage.css';

const CURRENT_CO2 = 4250;

export default function SimulationPage() {
  const navigate = useNavigate();
  const [animated, setAnimated] = useState(false);
  
  // Interactive Parameters
  const [boilerEfficiency, setBoilerEfficiency] = useState(70);
  const [fuelReduction, setFuelReduction] = useState(0);
  const [carbonCapture, setCarbonCapture] = useState(false);
  const [heatRecovery, setHeatRecovery] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  // Live Output Math
  let optimizedCO2 = CURRENT_CO2;

  // Boiler Efficiency: 70% is baseline. Every 1% increase reduces CO2 by 0.8%
  if (boilerEfficiency > 70) {
    optimizedCO2 -= CURRENT_CO2 * ((boilerEfficiency - 70) * 0.008);
  } else if (boilerEfficiency < 70) {
    optimizedCO2 += CURRENT_CO2 * ((70 - boilerEfficiency) * 0.008);
  }

  // Fuel Reduction: 1% fuel reduction = 1% CO2 reduction
  optimizedCO2 *= (1 - fuelReduction / 100);

  // Carbon Capture: Fixed 30% reduction if ON
  if (carbonCapture) {
    optimizedCO2 *= 0.70;
  }

  // Heat Recovery: Fixed 5% reduction if ON
  if (heatRecovery) {
    optimizedCO2 *= 0.95;
  }

  optimizedCO2 = Math.round(optimizedCO2);
  const reductionPercent = Math.round(((CURRENT_CO2 - optimizedCO2) / CURRENT_CO2) * 100);
  const isPositive = reductionPercent > 0;

  const chartData = [
    { name: 'Current Operations', co2: CURRENT_CO2, fill: 'var(--color-high)' },
    { name: 'Simulated Setup', co2: optimizedCO2, fill: 'var(--color-low)' }
  ];

  const handleRunScenario = () => {
    navigate('/results', { state: { reductionPercent, optimizedCO2, CURRENT_CO2, boilerEfficiency, fuelReduction, carbonCapture, heatRecovery } });
  };

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div>
          <h1 className="h1">Optimization Sandbox</h1>
          <p className="text-muted">Adjust operational parameters to simulate emission reductions in real-time.</p>
        </div>
        <button className="btn-primary d-flex align-center gap-2" onClick={handleRunScenario}>
          <Play size={18} fill="currentColor" /> Run Scenario
        </button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.2fr 1fr', gap: 'var(--spacing-5)' }}>
        
        {/* Left Column: Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div className="card">
            <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-4)' }}>
              <Sliders size={20} color="var(--accent-base)" /> Operational Sliders
            </h3>
            
            <div className="slider-group" style={{ marginBottom: 'var(--spacing-4)' }}>
              <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                <span style={{ fontWeight: 500 }}>Boiler Efficiency</span>
                <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{boilerEfficiency}%</span>
              </div>
              <input type="range" className="range-slider" min="50" max="90" value={boilerEfficiency} onChange={(e) => setBoilerEfficiency(Number(e.target.value))} />
              <div className="d-flex justify-between text-muted" style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                <span>Low (50%)</span>
                <span>Target (90%)</span>
              </div>
            </div>

            <div className="slider-group" style={{ marginBottom: 'var(--spacing-2)' }}>
              <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                <span style={{ fontWeight: 500 }}>Fuel Blend Optimization</span>
                <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{fuelReduction}% Reduction</span>
              </div>
              <input type="range" className="range-slider" min="0" max="40" value={fuelReduction} onChange={(e) => setFuelReduction(Number(e.target.value))} />
            </div>
          </div>

          <div className="card">
            <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-4)' }}>
              <Zap size={20} color="var(--color-medium)" /> Structural Toggles
            </h3>
            
            <label className="toggle-row d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-3)', cursor: 'pointer', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-sm)' }}>
              <span style={{ fontWeight: 500 }}>Enable Carbon Capture System</span>
              <div className={`switch-btn ${carbonCapture ? 'active' : ''}`}>
                <input type="checkbox" checked={carbonCapture} onChange={(e) => setCarbonCapture(e.target.checked)} hidden />
                <div className="knob"></div>
              </div>
            </label>

            <label className="toggle-row d-flex justify-between align-center" style={{ cursor: 'pointer', padding: '10px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-sm)' }}>
              <span style={{ fontWeight: 500 }}>Waste Heat Recovery System</span>
              <div className={`switch-btn ${heatRecovery ? 'active' : ''}`}>
                <input type="checkbox" checked={heatRecovery} onChange={(e) => setHeatRecovery(e.target.checked)} hidden />
                <div className="knob"></div>
              </div>
            </label>
          </div>

          <div className="card" style={{ borderColor: 'rgba(210, 153, 34, 0.4)', background: 'linear-gradient(135deg, rgba(210,153,34,0.1) 0%, var(--bg-card) 100%)' }}>
            <div className="d-flex align-center gap-2" style={{ color: 'var(--color-medium)', fontWeight: 600, marginBottom: 'var(--spacing-2)' }}>
              <Lightbulb size={18} /> Smart Recommendations
            </div>
            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li className="d-flex align-center gap-2" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}><CheckCircle2 size={14} color="var(--color-medium)" /> Increase boiler efficiency by 10% to meet EPA targets.</li>
              <li className="d-flex align-center gap-2" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}><CheckCircle2 size={14} color="var(--color-medium)" /> Enabling Carbon Capture provides the highest net ROI.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Live Output Display */}
        <div className="d-flex flex-column" style={{ flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div className="card text-center d-flex justify-center flex-column" style={{ padding: '3rem 2rem', alignItems: 'center' }}>
            <div className="text-muted" style={{ fontWeight: 500, marginBottom: 'var(--spacing-2)' }}>Estimated Net Impact</div>
            <div style={{ fontSize: '3rem', fontWeight: 800, color: isPositive ? 'var(--color-low)' : 'var(--text-primary)', marginBottom: 'var(--spacing-1)' }}>
              {isPositive ? `-${reductionPercent}%` : `${reductionPercent}%`}
            </div>
            <div className="text-muted">Total CO₂ Output Reduction</div>
          </div>

          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <h3 className="h3 text-center" style={{ marginBottom: 'var(--spacing-5)' }}>Emission Comparison (tons/day)</h3>
            <div style={{ width: '100%', height: '300px', flex: 1 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a303c" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', borderRadius: '8px' }} itemStyle={{ color: 'var(--text-primary)' }}/>
                  <Bar dataKey="co2" radius={[6, 6, 0, 0]} barSize={60}>
                    {chartData.map((entry, index) => (
                      <cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
