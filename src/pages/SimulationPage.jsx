import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Sliders, Zap, CheckCircle2, Play, Lightbulb, Hexagon } from 'lucide-react';
import { usePlant } from '../context/PlantContext';
import './SimulationPage.css';

export default function SimulationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedPlant } = usePlant();
  const CURRENT_CO2 = selectedPlant?.co2 || 4250;
  const [animated, setAnimated] = useState(false);
  
  // Context-Aware Selection
  const initialComponent = location.state?.selectedComponent || 'boiler';
  const [selectedComponent, setSelectedComponent] = useState(initialComponent); // 'boiler' | 'turbine' | 'chimney'

  // boiler State
  const [boilerEfficiency, setBoilerEfficiency] = useState(70);
  const [fuelReduction, setFuelReduction] = useState(0);
  const [boilerCarbonCapture, setBoilerCarbonCapture] = useState(false);
  const [heatRecovery, setHeatRecovery] = useState(false);

  // turbine State
  const [turbineEfficiency, setTurbineEfficiency] = useState(70);
  const [steamPressure, setSteamPressure] = useState(0);
  const [leakageReduction, setLeakageReduction] = useState(false);
  const [maintenanceOpt, setMaintenanceOpt] = useState(false);

  // chimney State
  const [ccsToggle, setCcsToggle] = useState(false);
  const [flueScrubber, setFlueScrubber] = useState(false);
  const [filterEfficiency, setFilterEfficiency] = useState(50);
  const [flowOpt, setFlowOpt] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  // Live Output Math
  let optimizedCO2 = CURRENT_CO2;

  if (selectedComponent === 'boiler') {
    if (boilerEfficiency > 70) optimizedCO2 -= CURRENT_CO2 * ((boilerEfficiency - 70) * 0.008);
    else if (boilerEfficiency < 70) optimizedCO2 += CURRENT_CO2 * ((70 - boilerEfficiency) * 0.008);
    optimizedCO2 *= (1 - fuelReduction / 100);
    if (boilerCarbonCapture) optimizedCO2 *= 0.70;
    if (heatRecovery) optimizedCO2 *= 0.95;
  } 
  else if (selectedComponent === 'turbine') {
    // Moderate impact
    if (turbineEfficiency > 70) optimizedCO2 -= CURRENT_CO2 * ((turbineEfficiency - 70) * 0.003); // 0.3% per percent
    else if (turbineEfficiency < 70) optimizedCO2 += CURRENT_CO2 * ((70 - turbineEfficiency) * 0.003);
    optimizedCO2 -= CURRENT_CO2 * (steamPressure * 0.001); // 0.1% per steam pressure unit
    if (leakageReduction) optimizedCO2 *= 0.96; // 4% reduction
    if (maintenanceOpt) optimizedCO2 *= 0.97; // 3% reduction
  } 
  else if (selectedComponent === 'chimney') {
    // High impact post-emission
    if (ccsToggle) optimizedCO2 *= 0.65; // Strong 35% reduction directly
    if (flueScrubber) optimizedCO2 *= 0.88; // 12% reduction
    if (filterEfficiency > 50) optimizedCO2 -= CURRENT_CO2 * ((filterEfficiency - 50) * 0.002); // 0.2% per filter unit
    if (flowOpt) optimizedCO2 *= 0.95; // 5% reduction
  }

  optimizedCO2 = Math.round(optimizedCO2);
  const reductionPercent = Math.round(((CURRENT_CO2 - optimizedCO2) / CURRENT_CO2) * 100);
  const isPositive = reductionPercent > 0;

  const chartData = [
    { name: 'Current Output', co2: CURRENT_CO2, fill: 'var(--color-high)' },
    { name: 'Simulated Setup', co2: optimizedCO2, fill: 'var(--color-low)' }
  ];

  const handleRunScenario = () => {
    navigate('/results', { state: { reductionPercent, optimizedCO2, CURRENT_CO2, score: reductionPercent * 2.5 + 40 } });
  };

  const getRecommendations = () => {
    switch(selectedComponent) {
      case 'boiler':
        return [
          { text: "Increase boiler efficiency by 10% to meet target ratios.", active: boilerEfficiency >= 80 },
          { text: "Carbon Capture provides the highest net ROI at source.", active: boilerCarbonCapture }
        ];
      case 'turbine':
        return [
          { text: "Improve blade efficiency handling via maintenance.", active: maintenanceOpt },
          { text: "Reduce steam leakage to recapture thermal runoff.", active: leakageReduction },
          { text: "Optimize steam pressure handling over 30%.", active: steamPressure >= 30 }
        ];
      case 'chimney':
        return [
          { text: "Install advanced scrubbers for NOX/SOX and CO2 capture.", active: flueScrubber || ccsToggle },
          { text: "Improve filtration systems above standard 50%.", active: filterEfficiency > 50 }
        ];
      default: return [];
    }
  };

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div>
          <h1 className="h1">Optimization Sandbox</h1>
          <p className="text-muted">Adjust operational parameters to simulate emission reductions.</p>
        </div>
        <div className="d-flex gap-3">
          <select 
            value={selectedComponent} 
            onChange={(e) => setSelectedComponent(e.target.value)}
            style={{ padding: '8px 16px', backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', outline: 'none' }}
          >
            <option value="boiler">Boiler Context</option>
            <option value="turbine">Turbine Context</option>
            <option value="chimney">Chimney / Flue Gas Context</option>
          </select>
          <button className="btn-primary d-flex align-center gap-2" onClick={handleRunScenario}>
            <Play size={18} fill="currentColor" /> Run Scenario
          </button>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.2fr 1fr', gap: 'var(--spacing-5)' }}>
        
        {/* Left Column: Context Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div className="card">
            <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-4)', textTransform: 'capitalize' }}>
              <Sliders size={20} color="var(--accent-base)" /> {selectedComponent} Variables
            </h3>
            
            {/* BOILER CONTROLS */}
            {selectedComponent === 'boiler' && (
              <>
                <div className="slider-group" style={{ marginBottom: 'var(--spacing-4)' }}>
                  <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                    <span style={{ fontWeight: 500 }}>Boiler Efficiency</span>
                    <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{boilerEfficiency}%</span>
                  </div>
                  <input type="range" className="range-slider" min="50" max="90" value={boilerEfficiency} onChange={(e) => setBoilerEfficiency(Number(e.target.value))} />
                </div>
                <div className="slider-group" style={{ marginBottom: 'var(--spacing-2)' }}>
                  <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                    <span style={{ fontWeight: 500 }}>Fuel Blend Optimization</span>
                    <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{fuelReduction}% Reduction</span>
                  </div>
                  <input type="range" className="range-slider" min="0" max="40" value={fuelReduction} onChange={(e) => setFuelReduction(Number(e.target.value))} />
                </div>
              </>
            )}

            {/* TURBINE CONTROLS */}
            {selectedComponent === 'turbine' && (
               <>
                 <div className="slider-group" style={{ marginBottom: 'var(--spacing-4)' }}>
                   <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                     <span style={{ fontWeight: 500 }}>Turbine Efficiency</span>
                     <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{turbineEfficiency}%</span>
                   </div>
                   <input type="range" className="range-slider" min="50" max="95" value={turbineEfficiency} onChange={(e) => setTurbineEfficiency(Number(e.target.value))} />
                 </div>
                 <div className="slider-group" style={{ marginBottom: 'var(--spacing-2)' }}>
                   <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                     <span style={{ fontWeight: 500 }}>Steam Pressure Opt.</span>
                     <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{steamPressure}%</span>
                   </div>
                   <input type="range" className="range-slider" min="0" max="100" value={steamPressure} onChange={(e) => setSteamPressure(Number(e.target.value))} />
                 </div>
               </>
            )}

            {/* CHIMNEY CONTROLS */}
            {selectedComponent === 'chimney' && (
               <div className="slider-group" style={{ marginBottom: 'var(--spacing-2)' }}>
                 <div className="d-flex justify-between" style={{ marginBottom: 'var(--spacing-1)' }}>
                   <span style={{ fontWeight: 500 }}>Emission Filter Efficiency</span>
                   <span style={{ color: 'var(--accent-base)', fontWeight: 600 }}>{filterEfficiency}%</span>
                 </div>
                 <input type="range" className="range-slider" min="50" max="100" value={filterEfficiency} onChange={(e) => setFilterEfficiency(Number(e.target.value))} />
               </div>
            )}
          </div>

          <div className="card">
            <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-4)' }}>
              <Zap size={20} color="var(--color-medium)" /> Hardware Toggles
            </h3>
            
            {selectedComponent === 'boiler' && (
              <>
                <ToggleRow label="Enable Carbon Capture System" state={boilerCarbonCapture} setState={setBoilerCarbonCapture} />
                <ToggleRow label="Waste Heat Recovery System" state={heatRecovery} setState={setHeatRecovery} />
              </>
            )}
            
            {selectedComponent === 'turbine' && (
              <>
                <ToggleRow label="Steam Leakage Reduction" state={leakageReduction} setState={setLeakageReduction} />
                <ToggleRow label="Maintenance Optimization Mode" state={maintenanceOpt} setState={setMaintenanceOpt} />
              </>
            )}

            {selectedComponent === 'chimney' && (
              <>
                <ToggleRow label="Post-Emission Carbon Capture (CCS)" state={ccsToggle} setState={setCcsToggle} />
                <ToggleRow label="Flue Gas Scrubber" state={flueScrubber} setState={setFlueScrubber} />
                <ToggleRow label="Exhaust Gas Flow Optimization" state={flowOpt} setState={setFlowOpt} />
              </>
            )}
          </div>

          <div className="card" style={{ borderColor: 'rgba(210, 153, 34, 0.4)', background: 'linear-gradient(135deg, rgba(210,153,34,0.1) 0%, var(--bg-card) 100%)' }}>
            <div className="d-flex align-center gap-2" style={{ color: 'var(--color-medium)', fontWeight: 600, marginBottom: 'var(--spacing-2)' }}>
              <Lightbulb size={18} /> Component Recommendations
            </div>
            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {getRecommendations().map((rec, i) => (
                <li key={i} className="d-flex align-start gap-2" style={{ fontSize: '0.9rem', color: rec.active ? 'var(--text-primary)' : 'var(--text-secondary)', transition: 'color 0.3s' }}>
                  <CheckCircle2 size={16} color={rec.active ? "var(--color-low)" : "var(--color-medium)"} style={{ marginTop: '2px', flexShrink: 0 }} /> 
                  {rec.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Live Output Display */}
        <div className="d-flex flex-column" style={{ flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div className="card text-center d-flex justify-center flex-column" style={{ padding: '3rem 2rem', alignItems: 'center', transition: 'all 0.4s' }}>
            <div className="text-muted" style={{ fontWeight: 500, marginBottom: 'var(--spacing-2)', textTransform: 'capitalize' }}>Estimated {selectedComponent} Impact</div>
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
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: 'rgba(0,0,0,0.03)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', borderRadius: '8px', boxShadow: 'var(--shadow-card)' }} itemStyle={{ color: 'var(--text-primary)' }}/>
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

function ToggleRow({ label, state, setState }) {
  return (
    <div
      className="toggle-row d-flex justify-between align-center"
      onClick={() => setState(prev => !prev)}
      style={{ cursor: 'pointer', userSelect: 'none' }}
    >
      <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{label}</span>
      <div className={`switch-btn ${state ? 'active' : ''}`}>
        <div className="knob"></div>
      </div>
    </div>
  );
}
