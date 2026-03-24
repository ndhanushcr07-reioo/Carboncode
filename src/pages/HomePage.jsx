import { useNavigate } from 'react-router-dom';
import { Wind, ArrowRight, Activity, Zap, BarChart3 } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    { icon: Activity, title: 'Emission Monitoring', desc: 'Real-time CO₂ and pollutant tracking across all plant components.' },
    { icon: Zap, title: 'Simulation Engine', desc: 'Run what-if scenarios and optimize fuel, efficiency, and capture systems.' },
    { icon: BarChart3, title: 'Analytics & Insights', desc: 'In-depth root cause analysis with automated prevention recommendations.' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #fafafa 50%, #f0fdf4 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--spacing-6)',
    }}>
      
      {/* Logo Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'var(--spacing-5)' }}>
        <div style={{ padding: '14px', backgroundColor: 'var(--accent-glow)', borderRadius: '16px' }}>
          <Wind color="var(--accent-base)" size={36} />
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Carbon <span style={{ color: 'var(--accent-base)' }}>Code</span>
        </div>
      </div>

      {/* Hero Text */}
      <div style={{ textAlign: 'center', maxWidth: '680px', marginBottom: 'var(--spacing-6)' }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          lineHeight: 1.15,
          color: 'var(--text-primary)',
          marginBottom: 'var(--spacing-4)',
          letterSpacing: '-0.02em',
        }}>
          Carbon Intelligence<br/>
          <span style={{ color: 'var(--accent-base)' }}>Platform</span>
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          marginBottom: 'var(--spacing-5)',
        }}>
          Smart emission monitoring and optimization for coal-based thermal power plants.
        </p>

        <button
          onClick={() => navigate('/dashboard')}
          className="btn-primary d-flex align-center gap-2"
          style={{
            margin: '0 auto',
            padding: '18px 40px',
            fontSize: '1.15rem',
            fontWeight: 600,
            borderRadius: '14px',
            boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
          }}
        >
          Enter Dashboard <ArrowRight size={22} />
        </button>
      </div>

      {/* Feature Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 'var(--spacing-4)',
        maxWidth: '900px',
        width: '100%',
      }}>
        {features.map((f) => (
          <div
            key={f.title}
            className="card"
            style={{ textAlign: 'center', padding: 'var(--spacing-5)', transition: 'transform 0.2s', cursor: 'default' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ display: 'inline-flex', padding: '12px', backgroundColor: 'var(--accent-glow)', borderRadius: '12px', marginBottom: 'var(--spacing-3)' }}>
              <f.icon size={24} color="var(--accent-base)" />
            </div>
            <div style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{f.title}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 'var(--spacing-6)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        Carbon Code v2.0 — Ministry of Power, Government of India
      </div>
    </div>
  );
}
