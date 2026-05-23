'use client';
import { useEffect, useState } from 'react';

interface Profile {
  name: string;
  role: string;
  status: string;
}

interface OptimizationResult {
  status?: string;
  optimized_route?: string[];
  [key: string]: any; 
}

export default function Home() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetch("http://localhost:8000/api/profiles")
      .then(res => res.json())
      .then((data: Profile[]) => {
        setProfiles(data);
      })
      .catch(err => console.error("Error fetching profiles:", err));
  }, []);

  const runAiOptimization = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/optimize-route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locations: ["Main Hub", "North Sorting Facility", "South Distribution Hub"]
        })
      });
      const data = await res.json();
      setOptimizationResult(data);
    } catch (err) {
      console.error("AI Error:", err);
    }
    setLoading(false);
  };

  const activeDriversCount = profiles.filter(p => p.status.toLowerCase() === 'active').length;

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh' }}>
      
      <header style={{ marginBottom: '30px', borderBottom: '1px solid #334155', paddingBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ color: '#38bdf8', fontSize: '2.2rem', margin: 0, fontWeight: '800', letterSpacing: '-0.05em' }}>
            Smart Logistics Analytics Hub
          </h1>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '25px', marginBottom: '30px' }}>
        
        <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ color: '#f43f5e', fontSize: '1.25rem', marginTop: 0, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              👤 Profile Gateway Node
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: '1.5' }}>
              The Laravel pipeline is securely connected to PostgreSQL instance. Core employee routing models are synced.
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '20px' }}>
            <div style={{ background: '#0f172a', padding: '15px', borderRadius: '8px', textAlign: 'center', border: '1px solid #1e293b' }}>
              <div style={{ color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 'bold' }}>Total Tracked</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#f43f5e', marginTop: '5px' }}>{profiles.length}</div>
            </div>
            <div style={{ background: '#0f172a', padding: '15px', borderRadius: '8px', textAlign: 'center', border: '1px solid #1e293b' }}>
              <div style={{ color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 'bold' }}>Ready Status</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#4ade80', marginTop: '5px' }}>{activeDriversCount}</div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155' }}>
          <h2 style={{ color: '#a855f7', fontSize: '1.25rem', marginTop: 0, marginBottom: '10px' }}>
            🤖 AI Route Optimization
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '20px' }}>
            Trigger real-time execution coordinates to the specialized Flask cluster to analyze geographic logistics constraints:
          </p>
          
          <button 
            onClick={runAiOptimization}
            style={{ 
              backgroundColor: '#38bdf8', 
              color: '#0f172a', 
              border: 'none', 
              padding: '14px 24px', 
              borderRadius: '8px', 
              fontWeight: 'bold', 
              cursor: 'pointer', 
              width: '100%',
              fontSize: '1rem',
              transition: 'background 0.2s'
            }}
          >
            {loading ? '🧬 Computing Multi-Stop Coordinates...' : '⚡ Fire Flask Optimization Sequence'}
          </button>

          {optimizationResult && (
            <div style={{ marginTop: '20px', background: '#0f172a', padding: '15px', borderRadius: '8px', border: '1px solid #a855f7' }}>
              <div style={{ color: '#a855f7', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '8px', textTransform: 'uppercase' }}>
                Flask Server Log Return Matrix:
              </div>
              <pre style={{ fontSize: '0.85rem', color: '#4ade80', whiteSpace: 'pre-wrap', margin: 0, fontFamily: 'monospace' }}>
                {JSON.stringify(optimizationResult, null, 2)}
              </pre>
            </div>
          )}
        </div>

      </div>

      <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', border: '1px solid #334155' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ color: '#10b981', fontSize: '1.4rem', margin: 0 }}>
              📊 Real-Time Business Intelligence Metrics
            </h2>
          </div>
          <span style={{ fontSize: '0.75rem', background: '#059669', color: '#fff', padding: '4px 10px', borderRadius: '20px', fontWeight: 'bold' }}>
            METABASE RUNNING
          </span>
        </div>
        
        <div style={{ 
          width: '100%', 
          borderRadius: '8px', 
          overflow: 'hidden', 
          border: '1px solid #334155', 
          backgroundColor: '#182235',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)'
        }}>

          <iframe
            src="http://127.0.0.1:3000/public/dashboard/381a8754-b5a4-4a08-b265-881e3dce462a?theme=night"
            width="100%"
            height="810"
            style={{ 
              border: 'none',
              display: 'block'
            }}
            scrolling="no"
          />
        </div>
      </div>

    </div> 
  );
}