import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertCircle, ArrowUpRight, ArrowDownRight, Activity, Thermometer, Wind, AlertTriangle, History } from 'lucide-react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { usePlant } from '../context/PlantContext';

const mockChartData = [
  { time: '00:00', co2: 420, baseline: 400 },
  { time: '04:00', co2: 435, baseline: 400 },
  { time: '08:00', co2: 510, baseline: 400 },
  { time: '12:00', co2: 580, baseline: 400 },
  { time: '16:00', co2: 540, baseline: 400 },
  { time: '20:00', co2: 490, baseline: 400 },
  { time: '24:00', co2: 460, baseline: 400 },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { selectedPlant } = usePlant();
  const [animated, setAnimated] = useState(false);
  const [recentSims, setRecentSims] = useState([]);

  // Default plant data used when no specific plant is selected via map
  const defaultPlant = { name: 'Ramagundam STPS', co2: 5200, efficiency: 35, power: 2600, risk: 'High' };
  const plant = selectedPlant || defaultPlant;

  // Generate mock chart data based on active plant CO2 baseline
  const getMockChartData = (base) => [
    { time: '00:00', co2: base - 10, baseline: base - 25 },
    { time: '04:00', co2: base + 15, baseline: base - 25 },
    { time: '08:00', co2: base + 85, baseline: base - 25 },
    { time: '12:00', co2: base + 160, baseline: base - 25 },
    { time: '16:00', co2: base + 120, baseline: base - 25 },
    { time: '20:00', co2: base + 70, baseline: base - 25 },
    { time: '24:00', co2: base + 40, baseline: base - 25 },
  ];

  useEffect(() => {
    setAnimated(true);

    const q = query(collection(db, 'simulations'), orderBy('timestamp', 'desc'), limit(3));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const sims = [];
      querySnapshot.forEach((doc) => {
        sims.push({ id: doc.id, ...doc.data() });
      });
      setRecentSims(sims);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="d-flex justify-between align-center" style={{ marginBottom: 'var(--spacing-5)' }}>
        <div>
          <h1 className="h1">{plant.name}</h1>
          <p className="text-muted">Real-time overview of critical emissions and performance.</p>
        </div>
        <div className="d-flex gap-3">
          <button className="btn-outline" onClick={() => navigate('/analysis')}>Analyze Plant</button>
          <button className="btn-primary" onClick={() => navigate('/simulation')}>Optimize Emissions</button>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-5)' }}>
        <MetricCard title="CO₂ Emissions" value={(selectedPlant?.co2 || 4250).toLocaleString()} unit="tons" trend="+5.2%" isBad />
        <MetricCard title="Power Generated" value={selectedPlant?.power || 850} unit="MW" trend="+1.1%" />
        <MetricCard title="Efficiency" value={selectedPlant?.efficiency || 38.5} unit="%" trend="-2.4%" isBad />
        <MetricCard title="Risk Exposure" value={selectedPlant?.risk || 'High'} badge={selectedPlant?.risk || 'High'} badgeClass={`badge-${(selectedPlant?.risk || 'High').toLowerCase()}`} />
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-5)' }}>
        {/* Chart Section */}
        <div className="card">
          <h3 className="h3" style={{ marginBottom: 'var(--spacing-4)' }}>Emission Trend (24h)</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={getMockChartData(selectedPlant?.co2 || 4250)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-light)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Line type="monotone" dataKey="co2" name="Current CO₂" stroke="var(--color-high)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="baseline" name="Target Baseline" stroke="var(--color-low)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts & Component Status */}
        <div className="d-flex" style={{ flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div className="card" style={{ flex: 1 }}>
            <h3 className="h3 d-flex align-center gap-2" style={{ marginBottom: 'var(--spacing-3)' }}><History size={18} color="var(--accent-base)"/> Recent Simulations</h3>
            <div className="d-flex" style={{ flexDirection: 'column', gap: 'var(--spacing-3)' }}>
              {recentSims.length > 0 ? (
                recentSims.map((sim) => (
                  <div key={sim.id} className="d-flex align-center justify-between" style={{ padding: 'var(--spacing-2) 0', borderBottom: '1px solid var(--border-light)' }}>
                    <div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                        Score: {sim.score}/100 
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Reduced: {sim.reductionPercent}% | Target: {sim.optimizedCO2}t
                      </div>
                    </div>
                    <span className="badge" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--color-low)' }}>
                      - {sim.currentCO2 - sim.optimizedCO2}t
                    </span>
                  </div>
                ))
              ) : (
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>No recent simulations found. Try running a scenario!</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3">
        <StatusCard title="Boiler Component" status="High" color="var(--color-high)" badgeClass="badge-high" icon={Thermometer} />
        <StatusCard title="Turbine Area" status="Medium" color="var(--color-medium)" badgeClass="badge-medium" icon={Activity} />
        <StatusCard title="Flue Gas Stack" status="High" color="var(--color-high)" badgeClass="badge-high" icon={Wind} />
      </div>
      
      <div className="d-flex justify-center" style={{ marginTop: 'var(--spacing-5)' }}>
        <button className="btn-outline d-flex align-center gap-2" onClick={() => navigate('/hotspots')}>
          View Hotspot Map <ArrowUpRight size={18} />
        </button>
      </div>
    </div>
  );
}

function MetricCard({ title, value, unit, trend, isBad, badge, badgeClass }) {
  const isPositive = trend && trend.startsWith('+');
  return (
    <div className="card">
      <div className="text-muted" style={{ marginBottom: 'var(--spacing-2)', fontWeight: 500 }}>{title}</div>
      <div className="d-flex align-center justify-between">
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {value} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{unit}</span>
        </div>
        {trend && (
          <div style={{ color: isBad ? 'var(--color-high)' : 'var(--color-low)', display: 'flex', alignItems: 'center', fontSize: '0.85rem', fontWeight: 600 }}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {Math.abs(parseFloat(trend))}%
          </div>
        )}
        {badge && (
          <span className={`badge ${badgeClass}`}>{badge}</span>
        )}
      </div>
    </div>
  );
}

function AlertItem({ message, time, type }) {
  const colors = { high: 'var(--color-high)', medium: 'var(--color-medium)', low: 'var(--color-low)' };
  return (
    <div className="d-flex align-center gap-3" style={{ padding: 'var(--spacing-2) 0', borderBottom: '1px solid var(--border-light)' }}>
      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colors[type] }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{message}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{time}</div>
      </div>
    </div>
  );
}

function StatusCard({ title, status, color, badgeClass, icon: Icon }) {
  return (
    <div className="card d-flex align-center justify-between">
      <div className="d-flex align-center gap-3">
        <div style={{ padding: '10px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)' }}>
          <Icon size={24} color={color} />
        </div>
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{title}</div>
          <div className="text-muted" style={{ fontSize: '0.85rem' }}>Emissions Status</div>
        </div>
      </div>
      <span className={`badge ${badgeClass}`}>{status}</span>
    </div>
  );
}
