import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThermometerSun, Activity, Wind, Waves, ArrowRight, AlertTriangle } from 'lucide-react';

const zones = [
  { id: 'boiler', name: 'Boiler Area', status: 'High', color: 'var(--color-high)', icon: ThermometerSun, level: '850 tons CO₂/day', cause: 'Poor combustion efficiency, unburnt coal.', suggestion: 'Optimize air-fuel ratio immediately.', x: '25%', y: '30%', width: '180px', height: '180px' },
  { id: 'flue', name: 'Chimney / Flue Gas', status: 'High', color: 'var(--color-high)', icon: Wind, level: '420 tons CO₂/day', cause: 'Scrubber system operating at 60% capacity.', suggestion: 'Run diagnostics on carbon scrubber.', x: '65%', y: '20%', width: '150px', height: '220px' },
  { id: 'turbine', name: 'Turbine Area', status: 'Medium', color: 'var(--color-medium)', icon: Activity, level: '120 tons CO₂/day', cause: 'Minor steam leakage leading to heat loss.', suggestion: 'Schedule maintenance for next shift.', x: '45%', y: '50%', width: '160px', height: '140px' },
  { id: 'cooling', name: 'Cooling Unit', status: 'Low', color: 'var(--color-low)', icon: Waves, level: '20 tons CO₂/day', cause: 'Normal operational emissions.', suggestion: 'Continue standard monitoring.', x: '75%', y: '60%', width: '140px', height: '140px' },
];

export default function HotspotMapPage() {
  const navigate = useNavigate();
  const [selectedZone, setSelectedZone] = useState(zones[0]);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease', height: '100%' }}>
      <h1 className="h1" style={{ marginBottom: 'var(--spacing-2)' }}>Facility Hotspot Map</h1>
      <p className="text-muted" style={{ marginBottom: 'var(--spacing-5)' }}>Interactive thermal and emission mapping of the power plant components.</p>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-5)', height: 'min(600px, 70vh)' }}>
        {/* Map Diagram container */}
        <div className="card d-flex justify-center align-center" style={{ position: 'relative', overflow: 'hidden', background: 'radial-gradient(circle at center, #1b232d 0%, var(--bg-card) 100%)' }}>
          {/* Abstract Plant Background Lines */}
          <div style={{ position: 'absolute', top: '10%', bottom: '10%', left: '35%', width: '4px', backgroundColor: 'var(--border-light)', zIndex: 0 }} />
          <div style={{ position: 'absolute', top: '40%', right: '25%', left: '35%', height: '4px', backgroundColor: 'var(--border-light)', zIndex: 0 }} />
          
          {zones.map((zone) => {
            const isSelected = selectedZone.id === zone.id;
            const glowColor = zone.color.replace(')', ', 0.3)').replace('rgb', 'rgba').replace('var(--color-high)', 'rgba(248, 81, 73, 0.4)').replace('var(--color-medium)', 'rgba(210, 153, 34, 0.4)').replace('var(--color-low)', 'rgba(46, 160, 67, 0.4)');

            return (
              <div
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                className="glass-panel d-flex justify-center align-center"
                style={{
                  position: 'absolute',
                  left: zone.x,
                  top: zone.y,
                  width: zone.width,
                  height: zone.height,
                  cursor: 'pointer',
                  flexDirection: 'column',
                  gap: '10px',
                  border: isSelected ? `2px solid ${zone.color}` : `1px solid var(--border-light)`,
                  boxShadow: isSelected ? `0 0 20px ${glowColor}` : 'none',
                  transform: isSelected ? 'scale(1.05) translateX(-50%)' : 'scale(1) translateX(-50%)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  zIndex: isSelected ? 10 : 1,
                  backgroundColor: isSelected ? 'rgba(21, 27, 34, 0.9)' : 'var(--bg-card-glass)',
                }}
              >
                <zone.icon size={32} color={zone.color} />
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: isSelected ? '#fff' : 'var(--text-primary)' }}>{zone.name}</div>
                <div className={`badge badge-${zone.status.toLowerCase()}`}>{zone.status}</div>
              </div>
            );
          })}
        </div>

        {/* Info Panel */}
        <div className="card d-flex" style={{ flexDirection: 'column' }}>
          <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--spacing-3)', marginBottom: 'var(--spacing-4)' }}>
            <div className="d-flex align-center gap-3" style={{ marginBottom: 'var(--spacing-3)' }}>
              <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <selectedZone.icon size={28} color={selectedZone.color} />
              </div>
              <div>
                <h3 className="h3" style={{ marginBottom: 0 }}>{selectedZone.name}</h3>
                <span className={`badge badge-${selectedZone.status.toLowerCase()}`} style={{ marginTop: '4px' }}>
                  {selectedZone.status} Emission
                </span>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <div>
              <div className="text-muted" style={{ marginBottom: '4px' }}>Current Level</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{selectedZone.level}</div>
            </div>

            <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
              <div className="d-flex align-center gap-2" style={{ color: 'var(--color-high)', marginBottom: '8px', fontWeight: 600 }}>
                <AlertTriangle size={16} /> Identified Cause
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {selectedZone.cause}
              </div>
            </div>

            <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
              <div className="d-flex align-center gap-2" style={{ color: 'var(--color-low)', marginBottom: '8px', fontWeight: 600 }}>
                <Activity size={16} /> Quick Suggestion
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {selectedZone.suggestion}
              </div>
            </div>
          </div>

          <button 
            className="btn-primary d-flex align-center justify-center gap-2" 
            style={{ width: '100%', marginTop: 'auto', padding: '14px' }}
            onClick={() => navigate('/analysis')}
          >
            Analyze This Zone <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
