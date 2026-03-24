import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map as MapIcon, Activity, Sliders, BarChart3, Wind } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Component Hotspots', path: '/hotspots', icon: MapIcon },
    { name: 'Analysis', path: '/analysis', icon: Activity },
    { name: 'Simulation', path: '/simulation', icon: Sliders },
    { name: 'Results', path: '/results', icon: BarChart3 },
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header d-flex align-center gap-2">
        <Wind color="var(--color-low)" size={28} />
        <div style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
          Carbon <span style={{ color: 'var(--color-low)' }}>Code</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={20} className="nav-icon" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="system-status">
          <div className="status-indicator"></div>
          <span>System Online</span>
        </div>
      </div>
    </aside>
  );
}
