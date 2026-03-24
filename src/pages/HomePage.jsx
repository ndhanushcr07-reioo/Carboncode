import { useNavigate } from 'react-router-dom';
import { Leaf, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: 'radial-gradient(circle at center, var(--bg-card) 0%, var(--bg-main) 100%)',
      textAlign: 'center',
      padding: 'var(--spacing-5)'
    }}>
      <div className="glass-panel" style={{ padding: '4rem', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ 
          background: 'rgba(46, 160, 67, 0.1)', 
          padding: '20px', 
          borderRadius: '50%', 
          marginBottom: 'var(--spacing-4)',
          boxShadow: '0 0 30px rgba(46, 160, 67, 0.2)'
        }}>
          <Leaf size={64} color="var(--color-low)" />
        </div>
        
        <h1 className="h1" style={{ fontSize: '3rem', marginBottom: 'var(--spacing-2)' }}>Carbon Code</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-5)', maxWidth: '600px' }}>
          Smart emission monitoring and optimization platform designed for modern coal-based thermal power plants. Track, analyze, and reduce your carbon footprint.
        </p>

        <button 
          className="btn-primary d-flex align-center gap-2" 
          style={{ fontSize: '1.1rem', padding: '12px 24px' }}
          onClick={() => navigate('/dashboard')}
        >
          Enter Dashboard <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
