import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function MainLayout() {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', width: '100vw' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 'var(--spacing-5)', overflowY: 'auto', height: '100vh' }}>
        <Outlet />
      </main>
    </div>
  );
}
