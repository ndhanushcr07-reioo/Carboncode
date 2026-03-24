import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertTriangle, Activity, Flame, Settings, Wind } from 'lucide-react';
import { usePlant } from '../context/PlantContext';

const zones = [
  { 
    id: 'boiler', 
    name: 'Boiler / Furnace', 
    status: 'High', 
    color: 'var(--color-high)',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1563725624796-0c8dd827ed6f?auto=format&fit=crop&q=80&w=800', 
    level: '850 tons CO₂/day', 
    cause: 'Poor combustion efficiency, unburnt coal residue.', 
    suggestion: 'Optimize air-fuel ratio immediately. Verify coal feed systems.'
  },
  { 
    id: 'turbine', 
    name: 'Steam Turbine', 
    status: 'Medium', 
    color: 'var(--color-medium)',
    icon: Settings,
    image: 'https://images.unsplash.com/photo-1537495329792-41ba24acdf2d?auto=format&fit=crop&q=80&w=800', 
    level: '120 tons CO₂/day', 
    cause: 'Minor steam leakage causing thermal energy loss.', 
    suggestion: 'Schedule preventive maintenance for the next operational shift.'
  },
  { 
    id: 'chimney', 
    name: 'Flue Gas Stack', 
    status: 'High',
    color: 'var(--color-high)',
    icon: Wind,
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e8115eb?auto=format&fit=crop&q=80&w=800', 
    level: '420 tons CO₂/day', 
    cause: 'Scrubber system operating below rated capacity.', 
    suggestion: 'Run diagnostics on carbon scrubber modules urgently.'
  }
];

export default function HotspotMapPage() {
  const navigate = useNavigate();
  const { selectedPlant } = usePlant();
  const [selectedZone, setSelectedZone] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.6s ease', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: 'var(--spacing-4)' }}>
        <h1 className="h1" style={{ marginBottom: 'var(--spacing-1)' }}>Component Hotspots</h1>
        <p className="text-muted">
          Active thermal anomaly detection. Select a component to view diagnostics and run simulations.
        </p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: selectedZone ? '2fr 1.2fr' : '1fr', gap: 'var(--spacing-5)', flex: 1 }}>
        
        {/* Left Side: Card Grid */}
        <div className={`grid ${selectedZone ? 'grid-cols-2' : 'grid-cols-3'}`} style={{ gap: 'var(--spacing-4)', alignContent: 'start' }}>
          {zones.map((zone) => {
            const isSelected = selectedZone?.id === zone.id;
            const Icon = zone.icon;
            
            return (
              <div
                key={zone.id}
                onClick={() => setSelectedZone(zone)}
                className="card"
                style={{
                  cursor: 'pointer',
                  padding: 0,
                  overflow: 'hidden',
                  border: isSelected ? `2px solid ${zone.color}` : '1px solid var(--border-light)',
                  boxShadow: isSelected ? `0 0 0 4px ${zone.color === 'var(--color-high)' ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.12)'}` : 'var(--shadow-card)',
                  transform: isSelected ? 'translateY(-4px)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ height: selectedZone ? '140px' : '200px', width: '100%', position: 'relative' }}>
                  <img src={zone.image} alt={zone.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }} />
                  {/* Icon badge */}
                  <div style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: '8px', padding: '6px 8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon size={16} color={zone.color} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1e293b' }}>{zone.name}</span>
                  </div>
                  {/* Status dot */}
                  <div style={{ position: 'absolute', bottom: '12px', right: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: zone.color, boxShadow: `0 0 8px ${zone.color}` }} />
                    <span className={`badge badge-${zone.status.toLowerCase()}`} style={{ fontSize: '0.7rem', padding: '3px 8px' }}>{zone.status}</span>
                  </div>
                </div>
                {!selectedZone && (
                  <div style={{ padding: 'var(--spacing-3)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{zone.level}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Side: Info Panel */}
        {selectedZone && (
          <div className="card animate-fade-in d-flex flex-column" style={{ position: 'relative', overflow: 'hidden', padding: 'var(--spacing-5)' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: selectedZone.color }} />
            
            <div className="d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-1)' }}>
              <selectedZone.icon size={22} color={selectedZone.color} />
              <h2 className="h2" style={{ margin: 0 }}>{selectedZone.name}</h2>
            </div>
            <div style={{ marginBottom: 'var(--spacing-4)' }}>
              <span className={`badge badge-${selectedZone.status.toLowerCase()}`}>
                {selectedZone.status} Anomaly Detected
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', flex: 1 }}>
              <div>
                <div className="text-muted" style={{ marginBottom: '4px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Recorded Outflow</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)' }}>{selectedZone.level}</div>
              </div>

              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.04)', border: '1px solid rgba(239, 68, 68, 0.12)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
                <div className="d-flex align-center gap-2" style={{ color: 'var(--color-high)', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>
                  <AlertTriangle size={15} /> Diagnostic Cause
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {selectedZone.cause}
                </div>
              </div>

              <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.12)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
                <div className="d-flex align-center gap-2" style={{ color: 'var(--color-low)', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem' }}>
                  <Activity size={15} /> Recommended Action
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {selectedZone.suggestion}
                </div>
              </div>
            </div>

            <button 
              className="btn-primary d-flex align-center justify-center gap-2" 
              style={{ width: '100%', marginTop: 'auto', padding: '16px', fontSize: '1rem' }}
              onClick={() => navigate('/simulation', { state: { selectedComponent: selectedZone.id } })}
            >
              Simulate This Component <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
